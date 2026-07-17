import { useState } from "react";

function SearchBar() {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim() !== "") {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(
        search
      )}`;
    }
  };

  return (
    <div className="main">
      <h1 className="logo">
        <span style={{ color: "#4285F4" }}>G</span>
        <span style={{ color: "#EA4335" }}>o</span>
        <span style={{ color: "#FBBC05" }}>o</span>
        <span style={{ color: "#4285F4" }}>g</span>
        <span style={{ color: "#34A853" }}>l</span>
        <span style={{ color: "#EA4335" }}>e</span>
      </h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search Google or type a URL"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="buttons">
          <button type="submit">Google Search</button>

          <button
            type="button"
            onClick={() =>
              (window.location.href = "https://www.google.com/doodles")
            }
          >
            I'm Feeling Lucky
          </button>
        </div>
      </form>
    </div>
  );
}

export default SearchBar;