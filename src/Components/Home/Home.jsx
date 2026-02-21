import React, { useEffect, useState } from "react";
import { fetchNews } from "../../Api/api";
import { Link } from "react-router-dom";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    author: "",
    language: "",
    country: "",
    category: "",
    content_type: "",
  });

  const loadNews = async (newFilters = filters) => {
    setLoading(true);
    const data = await fetchNews(newFilters);
    setArticles(data);
    setLoading(false);
  };

  useEffect(() => {
    loadNews();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    loadNews();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-4xl font-bold mb-6 border-b-4 border-green-500 pb-2">
        Latest News
      </h1>

      <form onSubmit={handleFilterSubmit} className="flex flex-wrap gap-3 mb-8">
        <input type="date" name="startDate" onChange={handleFilterChange} className="border p-2 rounded-md"/>
        <input type="date" name="endDate" onChange={handleFilterChange} className="border p-2 rounded-md"/>
        <input type="text" name="author" placeholder="Author" onChange={handleFilterChange} className="border p-2 rounded-md"/>
        <input type="text" name="language" placeholder="Language" onChange={handleFilterChange} className="border p-2 rounded-md"/>
        <input type="text" name="country" placeholder="Country" onChange={handleFilterChange} className="border p-2 rounded-md"/>
        <input type="text" name="category" placeholder="Category" onChange={handleFilterChange} className="border p-2 rounded-md"/>
        <input type="text" name="content_type" placeholder="Content Type" onChange={handleFilterChange} className="border p-2 rounded-md"/>
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Filter
        </button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Link key={article._id} to={`/news/${article._id}`}>
              <div className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
                <p className="text-gray-500 text-sm mb-1">{article.creator?.join(", ")}</p>
                <p className="text-gray-400 text-xs mb-2">{new Date(article.pubDate).toDateString()}</p>
                <p className="text-gray-700">{article.description?.slice(0, 120)}...</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}