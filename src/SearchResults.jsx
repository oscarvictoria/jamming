import React from "react";
import Tracklist from "./Tracklist";
import Playlist from "./Playlist";

function SearchResults(props) {
  console.log("SearchResults:", props.addTrack);
  return (
    <div>
      <h2> Search Results </h2>
      <Tracklist tracks={props.tracks} addTrack={props.addTrack} />
    </div>
  );
}

export default SearchResults;
