const PORTFOLIO_FILTERS = new Set(["pessah", "ete", "hiver"]);

export default async (request) => {
  const url = new URL(request.url);
  const filter = url.searchParams.get("type");

  if (!PORTFOLIO_FILTERS.has(filter)) return;

  url.searchParams.delete("type");
  return Response.redirect(url, 301);
};

export const config = {
  path: "/portfolio",
};
