export default async function handler(req, res) {
  const { category, page = 1, pageSize = 5, country = 'us' } = req.query;
  const apiKey = process.env.REACT_APP_NEWS_API;
  
  const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}&page=${page}&pageSize=${pageSize}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch news' });
  }
}