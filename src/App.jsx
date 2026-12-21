import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import Playlist from "./Playlist";

function App() {
  const tracks = [
    {
      id: 1,
      name: "Wonderwall",
      artist: "Oasis",
      album: "Morning Glory?",
    },
    {
      id: 2,
      name: "Slide Away",
      artist: "Oasis",
      album: "Definitely Maybe",
    },
    {
      id: 3,
      name: "Don't Look Back in Anger",
      artist: "Oasis",
      album: "Morning Glory?",
    },
  ];

  return (
    <div>
      <h1> Jamming </h1>

      <SearchBar />
      <div className="playlist-container">
        <SearchResults tracks={tracks} />

        <Playlist />
      </div>
    </div>
  );
}

export default App;
