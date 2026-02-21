import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchSingleNews } from "../../Api/api";

export default function NewsDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetchSingleNews(id).then(setArticle);
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
      <p className="text-gray-500 mb-1"><strong>Author:</strong> {article.creator?.join(", ")}</p>
      <p className="text-gray-500 mb-1"><strong>Date:</strong> {new Date(article.pubDate).toDateString()}</p>
      <p className="text-gray-500 mb-1"><strong>Category:</strong> {article.category?.join(", ")}</p>
      <p className="text-gray-700 my-4">{article.content || article.description}</p>
      <a href={article.link} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
        Read Original Source
      </a>
    </div>
  );
}