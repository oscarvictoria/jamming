import React from "react";
import Tracklist from "./Tracklist";

function Playlist(props) {
  return (
    <div>
      <h2> Playlist: {props.playListName} </h2>

      <Tracklist
        tracks={props.playListTracks}
        removeTrack={props.removeTrack}
      />
      <button> Save to Spotify </button>
    </div>
  );
}

export default Playlist;
