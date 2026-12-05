(function (root) {
  function normalize(value) {
    const reason = String(value ?? '').trim();
    return reason || null;
  }

  root.CQDemoOrderReason = { normalize };
})(globalThis);