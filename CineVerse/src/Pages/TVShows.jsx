import { useState } from "react";

export default function TVShows(){

    const[tvshows,setTvshows] = useState([]);
    const[loadingshows, setLoadingshow] = useState(false);
    // Popular People API
  useEffect(() => {
    const fetchPopular = async () => {
      setLoadingpopular(true)
      try {
        const response =await fetch(
          `https://api.themoviedb.org/3/person/popular`,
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
        setPopular(data.results);
      } catch (error) {
        console.error(error);
      }
      finally{
        setLoadingpopular(false)
      }
    };

    fetchPopular();
  }, []);
    return(
        <h1>
            tv shows
        </h1>
    )
}