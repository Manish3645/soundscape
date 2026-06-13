import { useEffect, useState } from "react";
import { searchSongs } from "../services/deezer";

export default function SongList() {
  const [songs, setSongs] = useState<any[]>([]);

  useEffect(() => {
    searchSongs("arijit singh")
      .then(setSongs)
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Soundscape Songs</h1>

      {songs.map((song) => (
        <div
          key={song.id}
          style={{
            display: "flex",
            gap: "15px",
            marginBottom: "20px",
            alignItems: "center",
          }}
        >
          <img src={song.image} width={80} alt={song.title} />

          <div>
            <h3>{song.title}</h3>
            <p>{song.artist}</p>

            <audio controls>
              <source src={song.preview} type="audio/mpeg" />
            </audio>
          </div>
        </div>
      ))}
    </div>
  );
}