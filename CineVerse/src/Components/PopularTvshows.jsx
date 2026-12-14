

import { useEffect, useState } from "react";

export default function PopularTvshows() {
  const [tvshows, setTvshows] = useState([]);
  const [loadingshows, setLoadingshow] = useState(false);

  // Fetch Popular TV Shows
  useEffect(() => {
    const fetchpopularShow = async () => {
      setLoadingshow(true);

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
        setTvshows(data.results || []);

      } catch (error) {
        console.error("Error fetching TV shows:", error);
        setTvshows([]);
      } finally {
        setLoadingshow(false);
      }
    };

    fetchpopularShow();
  }, []);

  return (
    <section className="bg-[#0B0912] px-6 md:px-10 pt-8 pb-4">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-5">
          <p className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase mb-2">
            What Everyone Is Watching
          </p>

          <h2 className="text-white text-2xl md:text-3xl font-bold">
            Popular TV Shows
          </h2>
        </div>

        {/* Loading */}
        {loadingshows ? (
          <div className="flex flex-col justify-center items-center py-12 gap-4">
            <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

            <p className="text-purple-300 text-sm animate-pulse">
              Loading TV Shows...
            </p>
          </div>

        ) : tvshows.length === 0 ? (
          <p className="text-gray-400 text-center py-12">
            No TV shows found.
          </p>

        ) : (
          /* TV Shows Carousel */
          <div className="tv-carousel-wrapper mt-0 mb-0 pt-0">

            <div className="tv-carousel-track">

              {tvshows.slice(0, 20).map((item, index) => {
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

      </div>
    </section>
  );
}
