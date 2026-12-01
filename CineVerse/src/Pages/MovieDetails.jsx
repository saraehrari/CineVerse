import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const[movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
const [error, setError] = useState("");


useEffect(() => {
   setLoading(true)
   setError("")
   const fetchMovie = async () => {
      try{
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}`,
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
          accept: "application/json",
        },
      }
    );
     if (!response.ok) {
        throw new Error("Failed to fetch movie!");
      }
   const data = await response.json();
      setMovie(data);

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  fetchMovie();
}, [id]);

 




  return (
   <div>
   <h1>{movie?.title}</h1>
<p>{movie?.overview}</p>

<img
  src={`https://image.tmdb.org/t/p/w500${movie?.poster_path}`}
  alt={movie?.title}
/>
{loading ? (
  <p>Loading...</p>
) : error ? (
  <p>{error}</p>
) : (
  <h1>{movie?.title}</h1>
)}
 

</div>
  );
}