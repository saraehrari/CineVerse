import { useEffect, useState } from "react";



export default function (){
    const [award, setAward] = useState([]);
      const [loadingAward, setLoadingAward] = useState(false);
    
      useEffect(() => {
        const fetchAward = async () => {
          setLoadingAward(true);
    
          try {
            const response = await fetch(
              "https://api.themoviedb.org/3/tv/popular",
              {
                headers: {
                  Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
                  accept: "application/json",
                },
              }
            );
    
            if (!response.ok) {
              throw new Error("Failed to fetch TV shows");
            }
    
            const data = await response.json();
            setAward(data.results);
          } catch (error) {
            console.error(error);
          } finally {
            setLoadingAward(false);
          }
        };
    
        fetchAward();
      }, []);
}