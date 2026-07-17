import "./Search.css";

function Search({ searchText, setSearchText }) {
  return (
    <div className="search">
      <span className="search-icon">🔍</span>
      <input
        className="search-input"
        type="text"
        placeholder="Insert your preferred name"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
    </div>
  );
}

export default Search;