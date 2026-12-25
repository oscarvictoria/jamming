import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import Playlist from "./Playlist";
import { authorizeSpotify, getAccessToken } from "./spotifyAuth";

function App() {
  async function searchSpotify(searchTerm) {
    if (!accessToken) {
      console.log("Connect to Spotify first");
      return;
    }

    const params = new URLSearchParams({
      q: searchTerm,
      type: "track",
      limit: "10",
    });

    const response = await fetch(
      `https://api.spotify.com/v1/search?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    if (response.ok) {
      const data = await response.json();

      const results = data.tracks.items.map((track) => {
        return {
          id: track.id,
          name: track.name,
          artist: track.artists.map((artist) => artist.name).join(", "),
          album: track.album.name,
          uri: track.uri,
        };
      });

      setTracks(results);
    } else {
      console.log(response.status);
    }
  }

  async function getSpotifyProfile() {
    const response = await fetch("https://api.spotify.com/v1/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (response.ok) {
      const data = await response.json();
      console.log(data);
    } else {
      console.log(response.status);
    }
  }

  const [accessToken, setAccessToken] = useState(null);

  async function handleGetAccessToken() {
    try {
      const token = await getAccessToken();
      setAccessToken(token);

      console.log("Access token received successfully");
    } catch (error) {
      console.error(error.message);
    }
  }

  const [tracks, setTracks] = useState([]);

  const [playListName, setPlaylistName] = useState("90s Favorites");

  const [playListTracks, setPlaylistTracks] = useState([]);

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

  async function savePlaylist() {
    if (!accessToken || !playListName.trim() || !playListTracks.length) {
      alert("Connect to Spotify, enter a name and add songs.");
      return;
    }

    if (playListTracks.length > 100) {
      alert("Please select a maximum of 100 songs.");
      return;
    }

    const trackUris = playListTracks.map((track) => {
      return track.uri;
    });

    try {
      // Create the playlist
      const response = await fetch("https://api.spotify.com/v1/me/playlists", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: playListName,
          public: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Playlist creation failed: ${response.status}`);
      }

      const playlist = await response.json();

      // Add songs to the playlist
      const tracksResponse = await fetch(
        `https://api.spotify.com/v1/playlists/${playlist.id}/items`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            uris: trackUris,
          }),
        },
      );

      if (!tracksResponse.ok) {
        throw new Error(
          `Playlist created, but adding songs failed: ${tracksResponse.status}`,
        );
      }

      alert("Playlist saved successfully!");

      setPlaylistTracks([]);
      setPlaylistName("New Playlist");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div>
      <h1> Jamming </h1>

      <button onClick={authorizeSpotify}>Connect to Spotify</button>
      <button onClick={handleGetAccessToken}>Complete Authorization</button>

      {accessToken && <p>Connected to Spotify!</p>}

      {accessToken && (
        <button onClick={getSpotifyProfile}>Test Spotify Connection</button>
      )}

      <SearchBar searchSpotify={searchSpotify} />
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
