import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const[movie, setMovie] = useEffect([]);


useEffect(() => {
  const fetchMovie = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}`,
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
          accept: "application/json",
        },
      }
    );

    const data = await response.json();

    setMovie(data);
  };

  fetchMovie();

}, [id]);

 




  return (
    <div>
      <h1>Movie ID: {id}</h1>
    </div>
  );
}