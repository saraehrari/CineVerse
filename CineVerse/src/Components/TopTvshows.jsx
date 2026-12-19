

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function TopTvshows() {
  const [topShows, setTopshows] = useState([]);
  const [loadingshow, setLoadingshow] = useState(false);
  const [search, setSearch] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // ---------------- FETCH TOP RATED TV SHOWS ----------------
  const fetchTopTVShows = async () => {
    setLoadingshow(true);
    setIsSearching(false);

    try {
      const response = await fetch(
        "https://api.themoviedb.org/3/tv/top_rated",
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
      setTopshows([]);
    } finally {
      setLoadingshow(false);
    }
  };

  // ---------------- INITIAL FETCH ----------------
  useEffect(() => {
    fetchTopTVShows();
  }, []);

  // ---------------- SEARCH TV SHOWS ----------------
  const handleSearch = async () => {
    if (!search.trim()) return;

    setLoadingshow(true);
    setIsSearching(true);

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
      setTopshows(data.results || []);

    } catch (error) {
      console.error(error);
      setTopshows([]);
    } finally {
      setLoadingshow(false);
    }
  };

  // ---------------- RESET SEARCH ----------------
  const handleReset = () => {
    setSearch("");
    fetchTopTVShows();
  };

  return (
    <section className="min-h-screen bg-[#0B0912] px-6 md:px-10 py-12">

      <div className="max-w-7xl mx-auto mb-12">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-white text-3xl md:text-5xl font-extrabold tracking-tight mt-12">
            Discover TV <span className="text-purple-500">Shows</span>
          </h1>

          <p className="text-gray-400 mt-3 max-w-xl text-sm md:text-base leading-relaxed">
            Explore amazing series, discover new stories, and find your next favorite show.
          </p>
        </div>

        {/* Search Area */}
        <div className="relative w-full max-w-3xl">

          <div className="relative flex items-center bg-[#171321] border border-purple-500/20 rounded-2xl p-2 focus-within:border-purple-500/70 transition-all duration-300">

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
              className="px-5 md:px-7 h-12 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-all duration-300"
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

      {/* TV Shows Section Title */}
<div className="max-w-7xl mx-auto mt-13">
  <h2 className="text-white text-2xl md:text-3xl font-bold">
    {isSearching ? "Search Results" : "Top Rated TV Shows"}
  </h2>

  <p className="text-gray-400 text-sm mt-2">
    {search
      ? "Explore shows matching your search."
      : "Discover the highest-rated television series."}
  </p>
</div>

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
      
                  {/* Movie Details Link */}
                  <Link
                    to={`/TVShowdeatils/${item.id}`}
                    className="block w-full mt-4 py-2.5 text-center rounded-xl bg-purple-600/15 text-purple-400 font-semibold text-sm border border-purple-500/20 hover:bg-purple-600 hover:text-white hover:border-purple-500 transition-all duration-300"
                  >
                    View Details <span className="ml-2">→</span>
                  </Link>
    </section>
  );
}
