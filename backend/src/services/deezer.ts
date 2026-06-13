export async function searchSongs(query: string) {
  const response = await fetch(
    `https://deezerdevs-deezer.p.rapidapi.com/search?q=${encodeURIComponent(query)}`,
    {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
        "X-RapidAPI-Host": "deezerdevs-deezer.p.rapidapi.com",
      },
    }
  );

  const data = await response.json();

  return data.data.map((song: any) => ({
    id: song.id,
    title: song.title,
    artist: song.artist.name,
    image: song.album.cover_medium,
    preview: song.preview,
  }));
}