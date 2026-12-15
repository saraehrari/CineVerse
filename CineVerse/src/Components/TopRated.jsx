
import { useEffect, useState } from "react";

export default function TopRated() {
  const [topmovie, setTopMovie] = useState([]);
  const [loadingtopmovie, setToploadingmovie] = useState(false);

  {/*Top Rated Movie*/}
  useEffect(() => {
    const fetchTopmovies = async () => {
      setToploadingmovie(true);
      try {
        const response = await fetch(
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
      } finally {
        setToploadingmovie(false);
      }
    };

    fetchTopmovies();
  }, []);

  return (
    <main>
      {/* Top Rated Movies */}

      <section className="relative bg-[#0B0912] px-5 sm:px-8 lg:px-12 py-20 overflow-hidden">

        {/* Background Glow */}
        <div className="absolute right-[-120px] top-20 w-80 h-80 bg-purple-700/10 blur-[130px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">

            <div>
              <p className="text-purple-400 uppercase tracking-[4px] text-xs font-bold mb-3">
                THE HIGHEST RATED
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                Top Rated <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500">Movies.</span>
              </h1>

              <p className="text-gray-400 mt-4 text-sm sm:text-base">
                The movies that earned their place among the best.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-gray-500 text-sm">
              <span className="text-yellow-400 text-lg">★</span>
              Audience Favorites
            </div>

          </div>

          {/* Movies Carousel */}
          {loadingtopmovie ? (
            <div className="flex flex-col justify-center items-center py-20 gap-5">

              <div className="w-12 h-12 border-[3px] border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

              <p className="text-purple-300 text-sm tracking-wide animate-pulse">
                Loading Top Rated Movies...
              </p>

            </div>
          ) : (

            <div className="flex gap-5 sm:gap-7 overflow-x-auto pb-7 pt-3 snap-x snap-mandatory scrollbar-hide">

              {topmovie.slice(0,20).map((item, index) => (

                <div
                  key={item.id}
                  className="group min-w-[190px] sm:min-w-[220px] md:min-w-[230px] snap-start cursor-pointer"
                >

                  {/* Movie Card */}
                  <div className="relative overflow-hidden rounded-2xl bg-[#171321] border border-white/[0.07] group-hover:border-purple-500/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_15px_35px_rgba(139,92,246,0.15)]">

                    {/* Movie Poster */}
                    <div className="relative h-[290px] sm:h-[310px] md:h-[340px] overflow-hidden">

                      <img
                        src={
                          item.poster_path
                            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                            : `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
                        }
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />

                      {/* Bottom Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#100D18] via-transparent to-black/20 opacity-80"></div>

                      {/* Ranking */}
                      <div className="absolute top-4 left-4 flex items-center justify-center w-10 h-10 rounded-xl bg-black/65 backdrop-blur-md border border-white/20 text-white font-extrabold text-sm">
                        #{String(index + 1).padStart(2, "0")}
                      </div>

                      {/* Rating */}
                      <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/75 backdrop-blur-md border border-yellow-400/20 text-white text-xs font-bold shadow-lg">
                        <span className="text-yellow-400">★</span>
                        {item.vote_average?.toFixed(1)}
                      </div>

                      {/* Poster Bottom Label */}
                      <div className="absolute bottom-4 left-4">
                        <span className="text-[10px] uppercase tracking-[2px] font-bold text-purple-300">
                          Top Rated
                        </span>
                      </div>

                    </div>

                    {/* Movie Information */}
                    <div className="p-4">

                      <h2 className="text-white font-bold text-sm sm:text-base truncate group-hover:text-purple-400 transition-colors duration-300">
                        {item.title}
                      </h2>

                      <div className="flex items-center justify-between mt-3">

                        <p className="text-gray-500 text-xs">
                          {item.release_date?.slice(0, 4)}
                        </p>

                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                          <span className="text-purple-300 text-[10px] font-bold uppercase tracking-wider">
                            Popular Choice
                          </span>
                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>
          )}

        </div>
      </section>
    </main>
  );
}
