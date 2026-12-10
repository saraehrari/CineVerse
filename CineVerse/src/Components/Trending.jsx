import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Trending(){
    const [movie, setMovie] = useState([]);
      const [loading, setLoading] = useState(false);

      // Trending Movies API
        useEffect(() => {
          const fetchtrandinMovies = async () => {
            setLoading(true);
      
            try {
              const response = await fetch(
                `https://api.themoviedb.org/3/trending/movie/week`,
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
              setMovie(data.results);
            } catch (error) {
              console.error(error);
            } finally {
              setLoading(false);
            }
          };
      
          fetchtrandinMovies();
        }, []);

        return(
            <main>
      {/* Trending Movies */}
      <section className="px-8 py-20 bg-[#0B0912]">
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-purple-400 uppercase tracking-[4px] text-xs font-bold mb-3">
                Discover What's Popular
              </p>

              <h2 className="text-4xl md:text-5xl font-extrabold text-white">
                Trending <span className="text-purple-500">Now</span>
              </h2>

              <p className="text-gray-400 mt-3">
                The movies everyone is talking about.
              </p>
            </div>

            <Link
              to="/Explore"
              className="hidden sm:block text-purple-400 hover:text-white transition-colors font-semibold"
            >
              View All Movies →
            </Link>
          </div>

          {/* Trending Grid */}
          {loading ? (
            <p className="text-purple-400 text-center py-10">
              Loading trending movies...
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {movie.slice(0, 6).map((item) => (
                <Link
                  to={`/movie/${item.id}`}
                  key={item.id}
                  className="group relative"
                >
                  {/* Poster Card */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#15111F] transition-all duration-500 group-hover:-translate-y-3 group-hover:border-purple-500/60 group-hover:shadow-[0_15px_40px_rgba(147,51,234,0.2)]">

                    {/* Movie Poster */}
                    <div className="relative h-[260px] sm:h-[320px] overflow-hidden">
                      <img
                        src={
                          item.poster_path
                            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                            : "https://placehold.co/500x750?text=No+Poster"
                        }
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Dark Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0912] via-transparent to-black/20 opacity-90" />

                      {/* Rating */}
                      <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                        <span className="text-yellow-400 text-sm">★</span>
                        <span className="text-white text-xs font-bold">
                          {item.vote_average?.toFixed(1) ?? "N/A"}
                        </span>
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-purple-950/40 opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-purple-500/40 scale-75 group-hover:scale-100 transition-transform duration-500">
                          →
                        </div>
                      </div>
                    </div>

                    {/* Movie Information */}
                    <div className="p-4">
                      <h3 className="text-white font-bold text-sm sm:text-base truncate group-hover:text-purple-400 transition-colors duration-300">
                        {item.title}
                      </h3>

                      <div className="flex items-center justify-between mt-3">
                        <p className="text-gray-500 text-xs">
                          {item.release_date?.slice(0, 4) || "Unknown"}
                        </p>

                        <span className="text-[10px] uppercase tracking-widest text-purple-400 font-bold">
                          Trending
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
</main>


        )
}