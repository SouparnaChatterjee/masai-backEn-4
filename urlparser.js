function parseUrl(fullUrl) {
  if (!fullUrl) throw new Error("URL is required");
  const parsed = new URL(fullUrl);
  const queryObj = {};
  parsed.searchParams.forEach((value, key) => queryObj[key] = value);

  return {
    hostname: parsed.hostname,
    pathname: parsed.pathname,
    query: queryObj
  };
}

module.exports = parseUrl;
