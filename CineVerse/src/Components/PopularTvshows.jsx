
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
<div className="flex items-end justify-between mb-7">

  <div>
    <p className="text-[#A78BFA] text-xs font-bold uppercase tracking-[3px] mb-2">
      The series collection
    </p>

    <h2 className="text-3xl sm:text-4xl font-bold text-white">
      Explore TV <span className="text-[#7C3AED]">Shows</span>
    </h2>

    <p className="text-gray-500 text-sm mt-2">
      Discover remarkable stories and unforgettable characters.
    </p>
  </div>

  <Link
    to="/tvShows"
    className="shrink-0 text-sm font-semibold text-[#A78BFA] hover:text-white transition-colors flex items-center gap-2"
  >
    View All Shows
    <span className="text-lg">→</span>
  </Link>

</div>

        {/* Loading */}
        {loadingshows ? (
          <div className="py-16 flex justify-center">
            <div className="w-9 h-9 border-2 border-[#7C3AED]/20 border-t-[#7C3AED] rounded-full animate-spin"></div>
          </div>

        ) : tvshows.length === 0 ? (
          <p className="text-center text-gray-400 py-16">
            No TV shows found.
          </p>

        ) : (

          /* Horizontal TV Collection */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {tvshows.slice(0, 9).map((item) => (
              <article
                key={item.id}
                className="flex gap-3 bg-[#121118] p-3 rounded-lg border border-white/[0.06] hover:border-[#7C3AED]/50 transition-colors duration-300"
              >

                {/* Poster */}
                <div className="w-24 sm:w-28 shrink-0 aspect-[2/3] overflow-hidden rounded-md bg-[#1B1823]">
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
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-col justify-between min-w-0 py-1">

                  <div>
                    <span className="text-[#A78BFA] text-[10px] font-bold uppercase tracking-widest">
                      TV Series
                    </span>

                    <h3 className="text-white font-semibold text-sm sm:text-base mt-2 line-clamp-2">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-xs mt-2">
                      {item.first_air_date?.slice(0, 4) || "Release date unavailable"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-[#A78BFA] text-xs font-semibold">
                      ★ {item.vote_average?.toFixed(1) || "N/A"}
                    </span>

                    <span className="text-gray-500 text-[10px]">
                      TMDB
                    </span>
                  </div>

                </div>

              </article>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

