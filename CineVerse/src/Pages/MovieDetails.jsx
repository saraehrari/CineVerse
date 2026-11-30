import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const[movie, setMovie] = useEffect([]);
  const [loading, setLoading] = useState(true);
const [error, setError] = useState("");


useEffect(() => {
   setLoading(true)
   try{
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
   }
  
  catch(error){
   setError()
  }

  finally{
   setLoading(false)
  }

}, [id]);

 




  return (
    <div>
      <h1>Movie ID: {id}</h1>
    </div>
  );
}