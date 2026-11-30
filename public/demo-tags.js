(function (root) {
  function normalize(value) {
    return String(value ?? '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function parse(value, knownTags = {}) {
    const aliases = new Map();
    Object.entries(knownTags).forEach(([key, label]) => {
      aliases.set(normalize(key), key);
      aliases.set(normalize(label), key);
    });

    const seen = new Set();
    return String(value ?? '')
      .split(/[,;\n]+/)
      .map((part) => part.trim().replace(/^#+/, '').trim())
      .filter(Boolean)
      .map((tag) => aliases.get(normalize(tag)) || tag)
      .filter((tag) => {
        const key = normalize(tag);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }

  function unique(values) {
    const seen = new Set();
    return (Array.isArray(values) ? values : [])
      .map((value) => String(value ?? '').trim())
      .filter(Boolean)
      .filter((tag) => {
        const key = normalize(tag);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
  }

  root.CQDemoTags = { parse, unique };
})(globalThis);