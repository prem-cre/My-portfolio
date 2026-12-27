// Real LeetCode activity for the "Proof of Work" section
const USERNAME = 'prem_code';
const QUERY = `query ($username: String!) {
  matchedUser(username: $username) {
    submitStats { acSubmissionNum { difficulty count } }
    userCalendar { submissionCalendar }
  }
}`;

export function summarize(user) {
  const solved = Object.fromEntries(
    user.submitStats.acSubmissionNum.map(({difficulty, count}) => [difficulty.toLowerCase(), count]),
  );
  const dailySubmissions = Object.entries(JSON.parse(user.userCalendar.submissionCalendar || '{}'))
    .map(([ts, count]) => ({date: new Date(ts * 1000).toISOString().slice(0, 10), submissions: Number(count)}))
    .filter((day) => day.submissions > 0)
    .sort((a, b) => a.date.localeCompare(b.date));
  let maxStreak = 0, streak = 0, previous = null;
  for (const {date} of dailySubmissions) {
    const day = Date.parse(date);
    streak = previous !== null && day - previous === 86400000 ? streak + 1 : 1;
    maxStreak = Math.max(maxStreak, streak);
    previous = day;
  }
  return {
    maxStreak,
    dailySubmissions,
    solved: {total: solved.all ?? 0, easy: solved.easy ?? 0, medium: solved.medium ?? 0, hard: solved.hard ?? 0},
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const response = await fetch('https://leetcode.com/graphql/', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Referer: 'https://leetcode.com/'},
      body: JSON.stringify({query: QUERY, variables: {username: USERNAME}}),
    });
    if (!response.ok) throw new Error(`LeetCode returned ${response.status}`);
    const user = (await response.json()).data?.matchedUser;
    if (!user) throw new Error('LeetCode profile not found');
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json(summarize(user));
  } catch (error) {
    console.error('LeetCode activity error:', error);
    return res.status(502).json({error: 'Unable to fetch LeetCode activity'});
  }
}
