import React from "react";

const ArticleItem = ({ article, query }) => {
  const highlightText = (text) => {
    if (!query) return text;
    return text.split(new RegExp(`(${query})`, "gi")).map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} style={{ backgroundColor: "yellow" }}>
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>{highlightText(article.title)}</h2>
      <p style={{ fontStyle: "italic", color: "gray" }}>{article.date}</p>
      <p>{highlightText(article.content)}</p>
      <hr />
    </div>
  );
};

export default ArticleItem;
