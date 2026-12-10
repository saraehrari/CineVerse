import { useEffect, useState } from "react";


export default function Upcoming(){
    const [upcoming, setUpcoming] = useState([]);
      const [upcomingLoading, setUpcomingLoading] = useState(false);

      // Upcoming Movies API
        useEffect(() => {
          const fetchupcoming = async () => {
            setUpcomingLoading(true);
      
            try {
              const response = await fetch(
                `https://api.themoviedb.org/3/movie/upcoming`,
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
              setUpcoming(data.results);
            } catch (error) {
              console.error(error);
            } finally {
              setUpcomingLoading(false);
            }
          };
      
          fetchupcoming();
        }, []);

        return(
            <main>
                {/* Upcoming Movies */}
      <section className="bg-[#0B0912] py-16 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-purple-400 text-xs tracking-[4px] font-bold mb-3">
                THE NEXT CHAPTER
              </p>

              <h1 className="text-white text-4xl font-extrabold">
                Coming Soon<span className="text-purple-500">.</span>
              </h1>

              <p className="text-gray-400 mt-3">
                Discover what's arriving next in cinema.
              </p>
            </div>

            <span className="text-4xl">🎬</span>
          </div>

          {/* Movie Grid */}
          {upcomingLoading ? (
            <div className="flex flex-col justify-center items-center py-16 gap-4">
              <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

              <p className="text-purple-300 text-sm animate-pulse">
                Loading upcoming movies...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {upcoming.slice(0, 6).map((item, index) => (
                <div
                  key={item.id}
                  className="group relative bg-[#171321] rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/60 hover:-translate-y-2 transition-all duration-500"
                >
                  {/* Backdrop */}
                  <div className="relative overflow-hidden">
                    <img
                      src={
                        item.backdrop_path
                          ? `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
                          : `https://image.tmdb.org/t/p/w500${item.poster_path}`
                      }
                      alt={item.title}
                      className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#171321] via-transparent to-black/20" />

                    <span className="absolute top-4 left-4 text-white/90 text-sm font-bold bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg">
                      #{String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="absolute top-4 right-4 bg-purple-600 text-white text-[10px] font-bold tracking-wider px-3 py-2 rounded-full">
                      COMING SOON
                    </span>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <h3 className="text-white text-xl font-bold group-hover:text-purple-400 transition-colors line-clamp-1">
                      {item.title}
                    </h3>

                    <div className="flex justify-between items-center mt-4">
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-wider">
                          Release Date
                        </p>
                        <p className="text-purple-300 font-semibold text-sm mt-1">
                          {item.release_date || "TBA"}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-gray-500 text-xs uppercase tracking-wider">
                          Rating
                        </p>
                        <p className="text-yellow-400 font-semibold text-sm mt-1">
                          ★ {item.vote_average?.toFixed(1) ?? "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="h-px bg-gradient-to-r from-purple-500/50 via-white/10 to-transparent mt-5" />

                    <p className="text-gray-500 text-xs mt-4 flex items-center gap-2">
                      <span className="text-purple-400">✦</span>
                      Get ready for the next premiere
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
            </main>
        )
}