import data from '../data/demoAds.json';

export async function fetchDemoAds({ searchTerms, limit = 12, after, before }) {
  const all = data.filter((ad) =>
    !searchTerms ? true : (ad.page_name?.toLowerCase().includes(searchTerms.toLowerCase()) || String(ad.funding_entity || '').toLowerCase().includes(searchTerms.toLowerCase()))
  );

  // Simple cursor emulation using indices
  let startIndex = 0;
  if (after != null) startIndex = parseInt(after, 10);
  if (before != null) startIndex = Math.max(parseInt(before, 10), 0);

  const slice = all.slice(startIndex, startIndex + limit);
  const nextIndex = startIndex + limit < all.length ? String(startIndex + limit) : null;
  const prevIndex = startIndex - limit >= 0 ? String(Math.max(startIndex - limit, 0)) : null;

  return {
    data: slice,
    paging: {
      cursors: { after: nextIndex, before: prevIndex },
      next: nextIndex ? true : null,
      previous: prevIndex ? true : null,
    },
  };
}

