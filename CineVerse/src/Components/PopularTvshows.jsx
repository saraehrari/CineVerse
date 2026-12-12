
import { useEffect, useState } from "react";

export default function PopularTvshows() {
  const [tvshows, setTvshows] = useState([]);
  const [loadingshows, setLoadingshow] = useState(false);
  const [search, setSearch] = useState("");

  // ---------------- FETCH POPULAR TV SHOWS ----------------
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
      setTvshows(data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingshow(false);
    }
  };

  // ---------------- SEARCH TV SHOWS ----------------
  const handleSearch = async () => {
    if (!search.trim()) return;

    setLoadingshow(true);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/tv?query=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("TV Show search failed");
      }

      const data = await response.json();
      setTvshows(data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingshow(false);
    }
  };

  // ---------------- INITIAL FETCH ----------------
  useEffect(() => {
    fetchpopularShow();
  }, []);

  // ---------------- RESET SEARCH ----------------
  const handleReset = () => {
    setSearch("");
    fetchpopularShow();
  };

  return (
    <>
      {/* TV Shows Section */}
      <section className="min-h-screen bg-[#0B0912] px-6 md:px-10 py-12">

        {/* Search Area */}
        <div className="max-w-7xl mx-auto mb-12">

          {/* Heading */}
          <div className="mb-8">

            <h1 className="text-white text-3xl md:text-5xl font-extrabold tracking-tight mt-12">
              Discover TV <span className="text-purple-500">Shows</span>
            </h1>

            <p className="text-gray-400 mt-3 max-w-xl text-sm md:text-base leading-relaxed">
              Explore amazing series, discover new stories, and find your next favorite show.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-3xl">
            <div className="absolute inset-0 bg-purple-600/10 blur-xl rounded-2xl"></div>

            <div className="relative flex items-center bg-[#171321] border border-purple-500/20 rounded-2xl p-2 focus-within:border-purple-500/70 focus-within:shadow-[0_0_25px_rgba(147,51,234,0.12)] transition-all duration-300">

              <span className="text-purple-400 text-2xl pl-3">
                ⌕
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Search your favorite TV shows..."
                className="flex-1 min-w-0 h-12 bg-transparent text-white placeholder-gray-500 px-4 outline-none text-sm md:text-base"
              />

              <button
                type="button"
                onClick={handleSearch}
                className="px-5 md:px-7 h-12 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-600/20"
              >
                Search
              </button>

              <button
                type="button"
                onClick={handleReset}
                title="Reset Search"
                className="w-12 h-12 ml-2 bg-white/5 text-purple-400 rounded-xl hover:bg-purple-600 hover:text-white transition-all duration-300"
              >
                ↻
              </button>
            </div>
          </div>
        </div>

        {/* Popular TV Shows */}
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase mb-2">
                What Everyone Is Watching
              </p>

              <h2 className="text-white text-2xl md:text-3xl font-bold">
                {search.trim() ? "Search Results" : "Popular TV Shows"}
              </h2>
            </div>
          </div>

          {/* Loading */}
          {loadingshows ? (
            <div className="flex flex-col justify-center items-center py-20 gap-4">
              <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

              <p className="text-purple-300 text-sm animate-pulse">
                Loading TV Shows...
              </p>
            </div>
          ) : tvshows.length === 0 ? (
            <p className="text-gray-400 text-center py-16">
              No TV shows found. Try another search.
            </p>
          ) : (

            /* TV Shows Carousel */
            <div className="relative">
              <div className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide">

                {tvshows.slice(0, 20).map((item) => (
                  <div
                    key={item.id}
                    className="group min-w-[190px] sm:min-w-[220px] md:min-w-[230px] snap-start cursor-pointer"
                  >

                    {/* Poster */}
                    <div className="relative h-[290px] md:h-[325px] overflow-hidden rounded-2xl bg-[#171321] border border-white/5">

                      <img
                        src={
                          item.poster_path
                            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                            : item.backdrop_path
                              ? `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
                              : "/placeholder.png"
                        }
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />

                      {/* Rating */}
                      <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg">
                        <span className="text-yellow-400 text-xs font-bold">
                          ★ {item.vote_average?.toFixed(1)}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-white font-semibold text-base mt-3 group-hover:text-purple-400 transition-colors duration-300 truncate">
                      {item.name}
                    </h3>

                    {/* Release Year */}
                    <p className="text-gray-500 text-sm mt-1">
                      {item.first_air_date?.slice(0, 4)}
                    </p>

                  </div>
                ))}

              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
