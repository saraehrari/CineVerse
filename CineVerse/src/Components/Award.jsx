


export default function (){
    const [award, setAward] = useState([]);
      const [loadingAward, setLoadingAward] = useState(false);
    
      useEffect(() => {
        const fetchFeatured = async () => {
          setLoadingFeatured(true);
    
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
            setFeatured(data.results);
          } catch (error) {
            console.error(error);
          } finally {
            setLoadingFeatured(false);
          }
        };
    
        fetchFeatured();
      }, []);
}