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
      uri: "spotify:track:abc123",
    },
    {
      id: 2,
      name: "Slide Away",
      artist: "Oasis",
      album: "Definitely Maybe",
      uri: "spotify:track:abc456",
    },
    {
      id: 3,
      name: "Don't Look Back in Anger",
      artist: "Oasis",
      album: "Morning Glory?",
      uri: "spotify:track:def-123",
    },
  ];

  const [playListName, setPlaylistName] = useState("90s Favorites");

  const [playListTracks, setPlaylistTracks] = useState([
    {
      id: 4,
      name: "Bitter Sweet Symphony",
      artist: "The Verve",
      album: "Urban Hymns",
      uri: "spotify:track:gsc-568",
    },
    {
      id: 5,
      name: "Common People",
      artist: "Pulp",
      album: "Different Class",
      uri: "spotify:track:ksc-588",
    },
  ]);

  function addTrack(song) {
    setPlaylistTracks((prev) => {
      const isDuplicate = prev.some((item) => {
        return item.id === song.id;
      });

      if (isDuplicate) {
        return prev;
      } else {
        return [...prev, song];
      }
    });
  }

  function removeTrack(song) {
    setPlaylistTracks((prev) => {
      return prev.filter((track) => {
        return track.id !== song.id;
      });
    });
  }

  function updatePlaylistName(name) {
    setPlaylistName(name);
  }

  function savePlaylist() {
    const trackUris = playListTracks.map((track) => {
      return track.uri;
    });

    console.log(trackUris);
  }

  return (
    <div>
      <h1> Jamming </h1>

      <SearchBar />
      <div className="playlist-container">
        <SearchResults addTrack={addTrack} tracks={tracks} />

        <Playlist
          playListName={playListName}
          playListTracks={playListTracks}
          removeTrack={removeTrack}
          updatePlaylistName={updatePlaylistName}
          savePlaylist={savePlaylist}
        />
      </div>
    </div>
  );
}

export default App;
