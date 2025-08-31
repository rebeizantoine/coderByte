import React, { useState } from "react";
import articles from "../articles.json";
import SearchBar from "../Components/SearchBar";
import ArticleList from "../Components/ArticleList";

const Home = () => {
  const [search, setSearch] = useState("");

  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <SearchBar search={search} setSearch={setSearch} />
      <ArticleList articles={filteredArticles} search={search} />
    </div>
  );
};

export default Home;
