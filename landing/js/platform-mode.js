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

  global.EuaPlatform = {
    isStaticPreviewHost,
    allowDemo() {
      return isStaticPreviewHost() || demoRequested();
    }
  };
})(window);