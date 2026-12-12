import { useEffect, useState } from "react";

export default function PopularTvshows() {
  const [tvshows, setTvshows] = useState([]);
  const [loadingshows, setLoadingshow] = useState(false);
  const [loading, setLoading] =useState(false)

   // ---------------- SEARCH MOVIES ----------------
  const handleSearch = async () => {

    if (!search.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }
 
      const data = await response.json();
      setMovie(data.results);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    const fetchpopularShow = async () => {
      setLoadingshow(true);

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/tv/popular`,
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
        setTvshows(data.results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingshow(false);
      }
    };

    fetchpopularShow();
  }, []);

   return (
  <>
    {/* Popular TV Shows */}
    <section className="bg-[#0B0912] px-6 md:px-10 py-12 ">

      {/* Heading */}
      <div className="flex items-center justify-between mb-7">
        <h1 className="text-white text-2xl md:text-3xl font-bold py-12">
          Popular TV Shows
        </h1>
      </div>

      {loadingshows ? (
        <div className="flex flex-col justify-center items-center py-16 gap-4">
          <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

          <p className="text-purple-300 text-sm animate-pulse">
            Loading Popular TV Shows...
          </p>
        </div>
      ) : (
        <div className="flex gap-5 overflow-x-auto pb-5 snap-x snap-mandatory scrollbar-hide">

          {tvshows.slice(0, 20).map((item) => (
            <div
              key={item.id}
              className="group min-w-[190px] sm:min-w-[220px] md:min-w-[230px] snap-start cursor-pointer"
            >
              {/* TV Show Poster */}
              <div className="h-[290px] md:h-[325px] overflow-hidden rounded-2xl bg-[#171321]">
                <img
                  src={
                    item.poster_path
                      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                      : `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
                  }
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Show Title */}
              <h2 className="text-white text-center font-semibold text-base mt-3 group-hover:text-purple-400 transition-colors duration-300 truncate">
                {item.name}
              </h2>
            </div>
          ))}

        </div>
      )}
    </section>
  </>
);
}