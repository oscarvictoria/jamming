import React from "react";
import Tracklist from "./Tracklist";

function Playlist(props) {
  return (
    <div>
      <h2>
        {" "}
        Playlist:{" "}
        <input
          placeholder="Enter playlist name"
          value={props.playListName}
          onChange={(event) => props.updatePlaylistName(event.target.value)}
        />
      </h2>

      <Tracklist
        tracks={props.playListTracks}
        removeTrack={props.removeTrack}
      />
      <button onClick={props.savePlaylist}> Save to Spotify </button>
    </div>
  );
}

export default Playlist;
