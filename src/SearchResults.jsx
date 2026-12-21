import React from "react";
import Tracklist from "./Tracklist";
import Playlist from "./Playlist";

function SearchResults(props) {
  return (
    <div>
      <h2> Search Results </h2>
      <Tracklist tracks={props.tracks} />
      {/* <Playlist /> */}
    </div>
  );
}

export default SearchResults;
