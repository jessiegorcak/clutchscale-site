"use strict";

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const net = require("node:net");
const { canonicalLocation } = require("../scripts/canada-redirect.cjs");

let server;
let port;
before(async () => {
  server = http.createServer((req, res) => {
    res.writeHead(200);
    res.end("next");
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  port = server.address().port;
});
after(() => new Promise((resolve) => {
  server.closeAllConnections();
  server.close(resolve);
}));

function request(host, path, method = "GET", extra = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: "127.0.0.1", port, path, method, headers: { host, ...extra } }, (res) => {
      let body = "";
      res.on("data", (chunk) => { body += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, location: res.headers.location, body }));
    });
    req.on("error", reject);
    req.end();
  });
}

const paths = [
  "/",
  "/company",
  "/company/",
  "/company/?a=1&a=2&b=%2F%20c+d&flag",
  "/?utm_source=test&x=",
  "/favicon.ico",
  "/_next/static/chunk.js",
  "/_next/data/build/company.json",
  "/api/health",
  "/api/leads",
  "/missing?q=a?b",
  "//evil.example/path?x=https://evil.example",
  "/encoded%2fpath/%7e",
  "/a?",
];

test("both Canadian hosts return a direct 301 preserving path and query", async () => {
  for (const host of ["clutchscale.ca", "www.clutchscale.ca", "CLUTCHSCALE.CA:443", "www.clutchscale.ca."]) {
    for (const path of paths) {
      for (const method of ["GET", "HEAD"]) {
        const res = await request(host, path, method);
        assert.equal(res.status, 301, host + path);
        assert.equal(res.location, "https://clutchscale.com" + path);
        assert.equal(new URL(res.location).origin, "https://clutchscale.com");
      }
    }
  }
  const post = await request("clutchscale.ca", "/api/leads?x=1", "POST");
  assert.equal(post.status, 301);
  assert.equal(post.location, "https://clutchscale.com/api/leads?x=1");
});

test("other hosts keep their existing behavior", async () => {
  for (const host of [
    "clutchscale.com",
    "www.clutchscale.com",
    "portal.clutchscale.com",
    "clutchscale-web-production.up.railway.app",
    "localhost:3000",
    "evilclutchscale.ca",
    "other.clutchscale.ca",
    "clutchscale.ca.evil.example",
  ]) {
    const res = await request(host, "/company?x=1", "GET", { "x-forwarded-host": "clutchscale.ca" });
    assert.deepEqual(res, { status: 200, location: undefined, body: "next" });
  }
});

test("absolute-form request targets cannot change the redirect origin", () => {
  assert.equal(
    canonicalLocation({ headers: { host: "clutchscale.ca" }, url: "http://evil.example/a?b=1" }),
    "https://clutchscale.com/a?b=1"
  );
  assert.equal(
    canonicalLocation({ headers: { host: "clutchscale.ca" }, url: "http://evil.example?b=1" }),
    "https://clutchscale.com/?b=1"
  );
});
