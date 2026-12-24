import React, { useState } from "react";

function SearchBar(props) {
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearch() {
    props.searchSpotify(searchTerm);
  }

  return (
    <div>
      <input
        value={searchTerm}
        placeholder="Enter a song or Artist"
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      <button onClick={handleSearch}> Search </button>
    </div>
  );
}

export default SearchBar;
