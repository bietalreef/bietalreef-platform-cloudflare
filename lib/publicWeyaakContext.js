// Only narrowly shaped public route identifiers; never copy arbitrary query data.
export function sanitizePageContext(raw = {}) {
  const result = {};
  const path = typeof raw.path === 'string' ? raw.path.split(/[?#]/)[0] : '/';
  result.path = /^\/(?:[a-z0-9-]+\/?)*$/i.test(path) && path.length <= 240 ? path : '/';
  for (const key of ['city','emirate','area','section','category','service','provider','productId']) {
    const value = raw[key];
    if (typeof value === 'string' && /^[a-z0-9][a-z0-9-]{0,79}$/i.test(value)) result[key] = value;
  }
  return result;
}
