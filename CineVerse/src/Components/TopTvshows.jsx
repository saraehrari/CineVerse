
import { useEffect, useState } from "react";

export default function TopTvshows() {
  const [topShows, setTopshows] = useState([]);
  const [loadingshow, setLoadingshow] = useState(false);

  // Top Rated TV Shows
  useEffect(() => {
    const fetchTopTVShows = async () => {
      setLoadingshow(true);

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/tv/top_rated`,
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
        setTopshows(data.results || []);

      } catch (error) {
        console.error(error);
      } finally {
        setLoadingshow(false);
      }
    };

    fetchTopTVShows();
  }, []);

  return (
    <section className="bg-black">
     
      {/* Loading */}
      {loadingshow ? (
        <div className="flex flex-col justify-center items-center py-20 gap-4">
          <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
         
          <p className="text-purple-300 text-sm animate-pulse">
            Loading TV Shows...
          </p>
        </div>
      ) : topShows.length === 0 ? (
        <p className="text-gray-400 text-center py-16">
          No TV shows found.
        </p>
      ) : (
        <div className="tv-carousel-wrapper">
          <div className="tv-carousel-track">
            {topShows.slice(0, 20).map((item, index) => {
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
