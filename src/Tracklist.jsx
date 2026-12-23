import React from "react";
import Track from "./Track";

function Tracklist(props) {
  console.log("Tracklist:", props.addTrack);
  return (
    <div>
      <ul>
        {props.tracks.map((track) => {
          return (
            <Track
              track={track}
              key={track.id}
              addTrack={props.addTrack}
              removeTrack={props.removeTrack}
            />
          );
        })}
      </ul>
    </div>
  );
}

export default Tracklist;
