// Real GitHub activity for the "Proof of Work" section. No token needed.
const USERNAME = 'prem-cre';
const get = async (url) => {
  const res = await fetch(url, {headers: {'User-Agent': 'portfolio'}});
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  return res;
};

// Each calendar cell carries data-date and data-level (0-4) in any order
export function parseContributions(html) {
  const days = [];
  for (const [tag] of html.matchAll(/<td[^>]*data-date[^>]*>/g)) {
    const date = tag.match(/data-date="([\d-]+)"/)?.[1];
    const level = tag.match(/data-level="(\d)"/)?.[1];
    if (date && level) days.push({date, level: Number(level)});
  }
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
  if (!days.length || !total) throw new Error('Could not read contribution calendar');
  days.sort((a, b) => a.date.localeCompare(b.date));
  return {days, totalContributions: Number(total.replace(/,/g, ''))};
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const [calendar, repos] = await Promise.all([
      get(`https://github.com/users/${USERNAME}/contributions`).then((r) => r.text()),
      get(`https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner`).then((r) => r.json()),
    ]);
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({
      ...parseContributions(calendar),
      totalRepos: repos.length,
      totalStars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    });
  } catch (error) {
    console.error('GitHub activity error:', error);
    return res.status(502).json({error: 'Unable to fetch GitHub activity'});
  }
}
