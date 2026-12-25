# Jammming

Jammming is a React web application that allows users to search for music, build custom playlists, and save them directly to their Spotify account using the Spotify Web API.

## Features

- Secure Spotify authentication using OAuth 2.0 with PKCE
- Live music search by song or artist
- Display track names, artists, and albums
- Add and remove tracks from a custom playlist
- Prevent duplicate tracks
- Rename playlists
- Create and save playlists directly to Spotify
- Reset the playlist after a successful save

## Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Spotify Web API
- OAuth 2.0 with PKCE
- Git and GitHub

## Getting Started

### Prerequisites

- Node.js and npm
- A Spotify account with the required API access
- A Spotify Developer application

### Installation

Clone the repository:

```bash
git clone https://github.com/oscarvictoria/jammming.git
cd jammming
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```env
VITE_SPOTIFY_CLIENT_ID=your_client_id
VITE_SPOTIFY_REDIRECT_URI=http://127.0.0.1:5173/
```

Register `http://127.0.0.1:5173/` as a redirect URI in your Spotify Developer Dashboard.

Start the development server:

```bash
npm run dev -- --host 127.0.0.1
```

Open `http://127.0.0.1:5173/` in your browser.

## How to Use

1. Connect your Spotify account.
2. Complete authorization.
3. Search for a song or artist.
4. Add your favorite tracks to the playlist.
5. Give your playlist a name.
6. Click **Save to Spotify**.
7. Find your newly created playlist in your Spotify library.

## What I Learned

This project helped me develop practical experience with:

- React component architecture and reusable components
- State management using React Hooks
- Passing data and callback functions through props
- Controlled form inputs
- Immutable state updates
- JavaScript array methods
- Asynchronous programming with async/await
- REST API integration using GET and POST requests
- OAuth authentication and authorization
- Environment variable configuration
- Error handling and input validation

## Future Improvements

- Improve responsive design and styling
- Automatically complete Spotify authorization
- Implement access token refreshing
- Add loading indicators and improved error messages
- Display album artwork
- Improve track selection feedback

## Project Status

**MVP completed.**

All core functionality has been implemented, including Spotify authentication, live search, playlist management, and saving playlists to Spotify.

## Acknowledgments

Built as part of the Codecademy Full-Stack Engineer learning path using the Spotify Web API.
