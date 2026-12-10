import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

 export default function TopRated(){
    const [topmovie, setTopMovie]= useState([]);
  const [loadingtopmovie, setToploadingmovie] = useState(false);

  {/*Top Rated Movie*/}
   useEffect(() => {
    const fetchTopmovies = async () => {
      setToploadingmovie(true)
      try {
        const response =await fetch(
          `https://api.themoviedb.org/3/movie/top_rated`,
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
        setTopMovie(data.results);
      } catch (error) {
        console.error(error);
      }
      finally{
        setToploadingmovie(false)
      }
    };

   fetchTopmovies();
  }, []);

   return(
      <main>
      {/* Top Rated Movies */}
         <section className="bg-[#0B0912] px-6 md:px-10 py-12">
  
     {/* Heading */}
       <div className="flex items-center justify-between mb-7">
          <h1 className="text-white text-2xl md:text-3xl font-bold">
             Top Rated Movies
                 </h1>
                     <Link
                          to="/Toprated"
                               className="text-purple-400 hover:text-purple-300 font-semibold text-sm md:text-base flex items-center gap-2 transition-colors duration-300"
                                    >
                                       View All Movies
                                       <span>→</span>
                                                  
                                                  </Link>
                                                       </div>
 
    {loadingtopmovie ? (
      <div className="flex flex-col justify-center items-center py-16 gap-4">
        <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

        <p className="text-purple-300 text-sm animate-pulse">
          Loading Top Rated Movies...
        </p>
      </div>
    ) : (
      <div className="flex gap-5 overflow-x-auto pb-5 snap-x snap-mandatory scrollbar-hide">

        {topmovie.slice(0, 10).map((item) => (
          <div
            key={item.id}
            className="group min-w-[190px] sm:min-w-[220px] md:min-w-[230px] snap-start cursor-pointer"
          >

            {/* Movie Poster */}
            <div className="h-[290px] md:h-[325px] overflow-hidden rounded-2xl bg-[#171321]">
              <img
                src={
                  item.poster_path
                    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                    : `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
                }
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Movie Title */}
            <h2 className="text-white text-center font-semibold text-base mt-3 group-hover:text-purple-400 transition-colors duration-300 truncate">
              {item.title}
            </h2>
          </div>
        ))}

      </div>
    )}
  
</section>

</main>
  )
 }