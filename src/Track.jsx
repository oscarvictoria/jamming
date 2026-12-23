import React from "react";
import Tracklist from "./Tracklist";

function Track(props) {
  return (
    <li>
      <p> {props.track.name} </p>
      {props.track.artist} | {props.track.album}{" "}
      {props.addTrack && (
        <button onClick={() => props.addTrack(props.track)}> + </button>
      )}
      {props.removeTrack && (
        <button onClick={() => props.removeTrack(props.track)}> - </button>
      )}
    </li>
  );
}

export default Track;
