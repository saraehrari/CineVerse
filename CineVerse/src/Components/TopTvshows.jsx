import { useEffect, useState } from "react";



export default function TopTvshows(){

    const[topShows, setTopshows]= useState([])
    const[loadingshow, setLoadingshow] = useState(false)

    {/*Top Rated TV Shwos*/}
       useEffect(() => {
        const fetchTopTVShows = async () => {
          setLoadingshow(true)
          try {
            const response =await fetch(
              `https://api.themoviedb.org/3/tv/top_rated`,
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
            setTopshows(data.results);
          } catch (error) {
            console.error(error);
          }
          finally{
            setLoadingshow(false)
          }
        };
    
       fetchTopTVShows();
      }, []);
}