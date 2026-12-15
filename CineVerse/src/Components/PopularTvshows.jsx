
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
    <section className="bg-[#08080C] px-5 sm:px-8 lg:px-12 py-12">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex items-center justify-between mb-7">

          <div>
            <p className="text-[#A78BFA] text-xs font-bold uppercase tracking-[3px] mb-2">
              Your next binge
            </p>

            <h2 className="text-white text-3xl sm:text-4xl font-bold">
              TV <span className="text-[#7C3AED]">Spotlight</span>
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Find a series that keeps you watching.
            </p>
          </div>

          <Link
            to="/tvShows"
            className="text-sm text-[#A78BFA] font-semibold hover:text-white transition-colors whitespace-nowrap"
          >
            View All <span className="text-lg">→</span>
          </Link>

        </div>

        {/* Loading */}
        {loadingshows ? (

          <div className="flex justify-center py-16">
            <div className="w-9 h-9 border-2 border-[#7C3AED]/20 border-t-[#7C3AED] rounded-full animate-spin"></div>
          </div>

        ) : tvshows.length === 0 ? (

          <p className="text-center text-gray-400 py-16">
            No TV shows found.
          </p>

        ) : (

          /* Poster Gallery */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-6">

            {tvshows.slice(0, 10).map((item, index) => (

              <article key={item.id} className="group min-w-0">

                {/* Poster */}
                <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-[#17151F]">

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
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Rating */}
                  <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white">
                    <span className="text-[#A78BFA]">★</span>{" "}
                    {item.vote_average?.toFixed(1) || "N/A"}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3">
                    <div className="text-center">
                      <span className="text-[#A78BFA] text-xs font-bold uppercase tracking-widest">
                        TV Series
                      </span>

                      <p className="text-white text-sm font-semibold mt-2 line-clamp-3">
                        {item.overview || "Discover this series."}
                      </p>
                    </div>
                  </div>

                  {/* Index */}
                  <span className="absolute bottom-2 right-2 text-white/70 text-xs font-bold">
                    #{String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                {/* Details */}
                <div className="pt-3">
                  <h3 className="text-white text-sm font-semibold truncate group-hover:text-[#A78BFA] transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-xs mt-1">
                    {item.first_air_date?.slice(0, 4) || "Release date unavailable"}
                  </p>
                </div>

              </article>

            ))}

          </div>
        )}

      </div>
    </section>
  );
}
