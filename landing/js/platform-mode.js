(function (global) {
  "use strict";

  function isStaticPreviewHost() {
    try {
      return /\.github\.io$/i.test(global.location.hostname);
    } catch (_error) {
      return false;
    }
  }

  function demoRequested() {
    try {
      return new URLSearchParams(global.location.search).get("demo") === "1";
    } catch (_error) {
      return false;
    }
  }

  // A static host (GitHub Pages) answers /api/* with an HTML error page (404, or 405 for POST); the real
  // server always answers /api/* with JSON, including its own 404s.
  function noServer(response) {
    try {
      return Boolean(response) && [404, 405, 501].includes(response.status) &&
        !(response.headers.get("content-type") || "").includes("application/json");
    } catch (_error) {
      return false;
    }
  }

  global.EuaPlatform = {
    isStaticPreviewHost,
    noServer,
    allowDemo() {
      return isStaticPreviewHost() || demoRequested();
    }
  };
})(window);