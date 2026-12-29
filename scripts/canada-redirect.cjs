"use strict";

// Redirect before Next.js normalizes trailing slashes or rewrites query strings.
// Requests for every other host continue through the standard Next.js server.
const http = require("node:http");

const REDIRECT_HOSTS = new Set(["clutchscale.ca", "www.clutchscale.ca"]);

function canonicalLocation(req) {
  const host = String(req.headers.host || "")
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");
  if (!REDIRECT_HOSTS.has(host)) return null;

  let target = req.url || "/";
  if (!target.startsWith("/")) {
    const absolute = /^https?:\/\/[^/?#]+([^#]*)/i.exec(target);
    if (absolute) {
      target = absolute[1] || "/";
      if (target.startsWith("?")) target = "/" + target;
    } else {
      target = "/";
    }
  }

  // Node reads HTTP request targets as latin1. Preserve existing percent-encoding.
  const safe = target.replace(/[^\x21-\x7e]/g, (char) =>
    encodeURIComponent(char)
  );
  return "https://clutchscale.com" + safe;
}

const originalCreateServer = http.createServer;
http.createServer = function createServer(...args) {
  const index = args.length - 1;
  if (index >= 0 && typeof args[index] === "function") {
    const next = args[index];
    args[index] = function redirectOrServe(req, res) {
      const location = canonicalLocation(req);
      if (!location) return next.call(this, req, res);
      req.resume();
      res.writeHead(301, { Location: location, "Content-Length": "0" });
      res.end();
    };
  }
  return originalCreateServer.apply(this, args);
};
require("node:module").syncBuiltinESMExports();

module.exports = { canonicalLocation };
