import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import Playlist from "./Playlist";

function App() {
  return (
    <div>
      <h1> Jamming </h1>

      <SearchBar />
      <div className="playlist-container">
        <SearchResults />

        <Playlist />
      </div>
    </div>
  );
}

export default App;
