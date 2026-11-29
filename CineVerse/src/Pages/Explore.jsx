import { useEffect, useState } from "react";

/* STATES */
export default function Explor(){
  const [movie, setMovie] =useState([]);
  const[loading, setLoading] =useState(false)
  const[sort, setSort]= useState('')
  const [search, setSearch] = useState("");

  /*USEEFECT*/
useEffect(() => {
  const fetchMovies = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "https://api.themoviedb.org/3/discover/movie",
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();
      setMovie(data.results);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  };

  fetchMovies();
}, []);

};