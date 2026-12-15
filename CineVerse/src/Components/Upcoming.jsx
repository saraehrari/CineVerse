
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Upcoming() {
  const [upcoming, setUpcoming] = useState([]);
  const [upcomingLoading, setUpcomingLoading] = useState(false);

  // Upcoming Movies API
  useEffect(() => {
    const fetchupcoming = async () => {
      setUpcomingLoading(true);

      try {
        const response = await fetch(
          "https://api.themoviedb.org/3/movie/upcoming",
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
        setUpcoming(data.results || []);
      } catch (error) {
        console.error(error);
        setUpcoming([]);
      } finally {
        setUpcomingLoading(false);
      }
    };

    fetchupcoming();
  }, []);

  return (
    <main>
      <section className="bg-[#08080C] px-5 sm:px-8 lg:px-12 py-12 md:py-16">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="flex items-end justify-between mb-8">

            <div>
              <p className="text-[#A78BFA] text-xs font-bold uppercase tracking-[3px] mb-2">
                Mark your calendar
              </p>

              <h2 className="text-white text-3xl sm:text-4xl font-bold">
                Coming <span className="text-[#7C3AED]">Soon.</span>
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                A first look at the movies arriving next.
              </p>
            </div>

            <span className="hidden sm:block text-gray-500 text-xs tracking-widest">
              UPCOMING RELEASES
            </span>

          </div>

          {/* Loading */}
          {upcomingLoading ? (

            <div className="flex justify-center py-16">
              <div className="w-9 h-9 border-2 border-[#7C3AED]/20 border-t-[#7C3AED] rounded-full animate-spin"></div>
            </div>

          ) : (

            /* Upcoming Movies Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {upcoming.slice(0, 6).map((item) => (

                <article
                  key={item.id}
                  className="group flex bg-[#121118] border border-white/[0.06] rounded-lg overflow-hidden hover:border-[#7C3AED]/50 transition-all duration-300"
                >

                  {/* Movie Image */}
                  <div className="relative w-32 sm:w-40 shrink-0 overflow-hidden bg-[#17151F]">

                    <img
                      src={
                        item.backdrop_path
                          ? `https://image.tmdb.org/t/p/w500${item.backdrop_path}`
                          : item.poster_path
                            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                            : "/placeholder.png"
                      }
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full min-h-[190px] object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                  </div>

                  {/* Movie Details */}
                  <div className="flex flex-col justify-between flex-1 p-4 sm:p-5 min-w-0">

                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full"></span>

                        <span className="text-[#A78BFA] text-[10px] font-bold uppercase tracking-widest">
                          Upcoming Movie
                        </span>
                      </div>

                      <h3 className="text-white text-base sm:text-lg font-bold line-clamp-2 group-hover:text-[#A78BFA] transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-gray-500 text-xs mt-2 line-clamp-2">
                        {item.overview || "Get ready for this upcoming release."}
                      </p>
                    </div>

                    <div className="flex items-end justify-between gap-2 mt-4 pt-3 border-t border-white/[0.07]">

                      <div>
                        <p className="text-gray-500 text-[10px] uppercase tracking-wider">
                          Release Date
                        </p>

                        <p className="text-[#A78BFA] text-sm font-semibold mt-1">
                          {item.release_date || "TBA"}
                        </p>
                      </div>

                      <span className="text-yellow-400 text-xs font-semibold whitespace-nowrap">
                        ★ {item.vote_average?.toFixed(1) ?? "N/A"}
                      </span>

                    </div>

                  </div>

                </article>

              ))}

            </div>
          )}

        </div>
      </section>
    </main>
  );
}
