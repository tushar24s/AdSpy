
// Facebook Ad Library API service
// Minimal wrapper around the Ads Archive endpoint

const BASE_URL = 'https://graph.facebook.com/v19.0/ads_archive';

/**
 * Build query string from params dictionary.
 */
function toQueryString(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    if (Array.isArray(value)) {
      value.forEach((v) => query.append(key, String(v)));
    } else {
      query.set(key, String(value));
    }
  });
  return query.toString();
}

/**
 * Fetch ads from Facebook Ad Library.
 * Required: accessToken, ad_reached_countries (ISO2), ad_type, search_terms
 */
export async function fetchAds({
  accessToken,
  searchTerms,
  reachedCountries = ['US'],
  adType = 'POLITICAL_AND_ISSUE_ADS',
  fields = 'id,ad_creation_time,ad_snapshot_url,bylines,page_id,page_name,currency,funding_entity',
  limit = 10,
  after,
  before,
}) {
  if (!accessToken) {
    throw new Error('Missing access token. Provide a valid Facebook access token.');
  }
  if (!searchTerms) {
    throw new Error('Missing keyword. Enter a search keyword.');
  }

  const params = {
    access_token: accessToken,
    ad_reached_countries: reachedCountries,
    ad_type: adType,
    search_terms: searchTerms,
    fields,
    limit,
    after,
    before,
  };

  const url = `${BASE_URL}?${toQueryString(params)}`;
  const response = await fetch(url);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`API error ${response.status}: ${text}`);
  }
  return response.json();
}

export function parsePagingCursors(paging) {
  return {
    next: paging?.cursors?.after || null,
    prev: paging?.cursors?.before || null,
    hasNext: Boolean(paging?.next),
    hasPrev: Boolean(paging?.previous),
  };
}


