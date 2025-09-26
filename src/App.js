import React, { useState } from "react";
import "./App.css"; // We'll add some styling here

const articles = [
  { id: 1, content: "React makes building UI components simple." },
  { id: 2, content: "Learning JavaScript is essential for web development." },
  { id: 3, content: "Use React hooks for state management." },
  { id: 4, content: "CSS allows you to style your web pages beautifully." },
  { id: 5, content: "HTML provides the structure of your web page." },
  { id: 6, content: "JavaScript powers the interactivity on web pages." },
  { id: 7, content: "Node.js allows you to run JavaScript on the server." },
  { id: 8, content: "React Router helps with routing in single-page applications." },
  { id: 9, content: "Redux helps manage state across large applications." },
  { id: 10, content: "TypeScript adds type safety to JavaScript." },
  { id: 11, content: "Responsive design ensures apps work on all devices." },
  { id: 12, content: "Testing is important to catch bugs early." },
];

function App() {
  const [query, setQuery] = useState("");

  const handleChange = (e) => setQuery(e.target.value);

  const highlightText = (text, query) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi"); // case-insensitive
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? <mark key={i}>{part}</mark> : part
    );
  };

  const filteredArticles = articles.filter((article) =>
    article.content.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Article Search</h1>
      <input
        type="text"
        placeholder="Type to search..."
        value={query}
        onChange={handleChange}
        className="search-input"
      />
      <p className="results-count">
        {filteredArticles.length} post{filteredArticles.length !== 1 ? "s" : ""} found
      </p>
      <div className="articles-container">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <div key={article.id} className="article-card">
              {highlightText(article.content, query)}
            </div>
          ))
        ) : (
          <p>No results found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
