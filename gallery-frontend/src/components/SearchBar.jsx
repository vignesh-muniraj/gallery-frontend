import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Search by title/description"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <input
        type="text"
        placeholder="Filter by tag"
        value={tag}
        onChange={(e) => setTag(e.target.value)}
      />
      <button onClick={() => onSearch(query, tag)}>Search</button>
    </div>
  );
}

export default SearchBar;
