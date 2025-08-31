import React from "react";
import ArticleItem from "./ArticleItem";

const ArticleList = ({ articles, search }) => {
  return (
    <div>
      <p>
        <strong>{articles.length}</strong> posts were found.
      </p>

      {articles.map((article, index) => (
        <ArticleItem key={index} article={article} query={search} />
      ))}
    </div>
  );
};

export default ArticleList;
