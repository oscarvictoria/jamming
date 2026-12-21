import React from "react";
import Tracklist from "./Tracklist";

function Track(props) {
  return (
    <li>
      <p> {props.track.name} </p>
      {props.track.artist} | {props.track.album}
    </li>
  );
}

export default Track;
