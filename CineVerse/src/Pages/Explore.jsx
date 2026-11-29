import { useEffect, useState } from "react";

/* STATES */
export default function Explor(){
  const [movie, setMovie] =useState([]);
  const[loading, setLoading] =useState(false)
  const[sort, setSort]= useState('')
  const [search, setSearch] = useState("");


  /* USEEFFECT */
  useEffect(()=>{

    const fetchMovies= async() => {
    setLoading(true);
  const response = await fetch(
  "https://api.themoviedb.org/3/discover/movie",
  {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      accept: "application/json",
    },
  }
);
    }
    fetchMovies()
  },[])
}