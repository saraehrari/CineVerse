
import { useEffect, useState } from "react";

export default function TopRatedMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTopRatedMovies = async () => {
      setLoading(true);

      try {
        const response = await fetch(
          "https://api.themoviedb.org/3/movie/top_rated",
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
              accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch top-rated movies");
        }

        const data = await response.json();
        setMovies(data.results || []);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTopRatedMovies();
  }, []);

   return (
    <section className="bg-[#0B0912] py-16 md:py-20 px-6 md:px-10">

      {/* Section Heading */}
      <div className="max-w-7xl mx-auto">

        <h1 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
        Award-Winning<span className="text-purple-500"> & Highly Rated</span>
        </h1>

        <p className="text-gray-400 text-sm md:text-base mt-3">
          Discover the TV shows everyone is watching this week.
        </p>

      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex flex-col justify-center items-center py-20 gap-4">
          <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

          <p className="text-purple-300 text-sm animate-pulse">
            Loading TV Shows...
          </p>
        </div>

      ) : movies.length === 0 ? (
        <p className="text-gray-400 text-center py-16">
          No TV shows found.
        </p>

      ) : (
        <div className="tv-carousel-wrapper">
          <div className="tv-carousel-track">

            {movies.slice(0, 20).map((item, index) => {
              const offset = index - 4;

              return (
                <div
                  key={item.id}
                  className="tv-carousel-card"
                  data-offset={offset}
                >
                  <div className="tv-poster">

                    <img
                      src={
                        item.poster_path
                          ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                          : item.backdrop_path
                            ? `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
                            : "/placeholder.png"
                      }
                      alt={item.name}
                      loading="lazy"
                    />

                    <div className="tv-rating">
                      ★ {item.vote_average?.toFixed(1)}
                    </div>

                    <div className="tv-poster-overlay">
                      <h3>{item.name}</h3>
                      <p>{item.first_air_date?.slice(0, 4)}</p>
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        </div>
      )}

    </section>
  );
}


