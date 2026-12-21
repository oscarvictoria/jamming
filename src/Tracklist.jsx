import React from "react";
import Track from "./Track";

function Tracklist(props) {
  return (
    <div>
      <ul>
        {props.tracks.map((track) => {
          return <Track track={track} key={track.id} />;
        })}
      </ul>
    </div>
  );
}

export default Tracklist;
