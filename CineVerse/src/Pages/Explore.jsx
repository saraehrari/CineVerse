
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

// Explore Movies Page
export default function Explor({ favorite, setFavorite }) {

  // ---------------- STATES ----------------
  const [movie, setMovie] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState("popularity.desc");
  const [search, setSearch] = useState("");
const [searchParams] = useSearchParams();
const genreId = searchParams.get("genre");

  // ---------------- FETCH MOVIES ----------------
  useEffect(() => {

    const fetchMovies = async () => {
      setLoading(true);
 
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/discover/movie?sort_by=${sort}&with_genres={genreId || ""`,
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

    fetchMovies();

  }, [sort]);


  // ---------------- SEARCH MOVIES ----------------
  const handleSearch = async () => {

    if (!search.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }
 
      const data = await response.json();
      setMovie(data.results);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  };


  // ---------------- TOGGLE FAVORITES ----------------
  function toggleFavorites(movieItem) {

    setFavorite((previousFavorites) => {

      const isFavorite = previousFavorites.some(
        (item) => item.id === movieItem.id
      );

      if (isFavorite) {
        // Remove movie from favorites
        return previousFavorites.filter(
          (item) => item.id !== movieItem.id
        );
      }

      // Add movie to favorites
      return [...previousFavorites, movieItem];

    });
  }


  // ---------------- RESET SEARCH ----------------
  const handleReset = () => {
    window.location.reload();
  };


  // ---------------- JSX ----------------
  return (
    <section className="min-h-screen bg-[#0B0912] px-8 py-12">

      <div className="max-w-7xl mx-auto">

        {/* Search and Filter Section */}
        <section className="px-6 pt-10 pb-12">

          <div className="max-w-5xl mx-auto text-center">

            {/* Section Heading */}
            <p className="text-purple-400 uppercase tracking-[4px] text-sm font-semibold mb-4">
              Discover Your Next Movie
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">
              Find Your <span className="text-purple-500">Favorite</span> Movies
            </h1>

            <p className="text-gray-400 text-base md:text-lg mb-10">
              Search through thousands of movies and discover something amazing.
            </p>


            {/* Search Input and Sort Options */}
            <div className="flex flex-col md:flex-row items-center gap-4">

              {/* Search Input */}
              <div className="relative flex-1 w-full">

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search movies..."
                  className="w-full h-14 bg-[#171321] text-white placeholder-gray-500 pl-12 pr-40 rounded-xl border border-purple-500/20 outline-none focus:border-purple-500 transition-all duration-300"
                />

                {/* Search Icon */}
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-purple-400 text-2xl">
                  ⌕
                </span>

                {/* Search and Reset Buttons */}
                <div className="absolute right-2 top-2 bottom-2 flex gap-2">

                  <button
                    type="button"
                    onClick={handleSearch}
                    className="px-4 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-all"
                  >
                    Search
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    title="Refresh Page"
                    className="px-3 bg-[#252033] text-purple-400 rounded-lg hover:bg-purple-600 hover:text-white transition-all"
                  >
                    ↻
                  </button>

                </div>
              </div>


              {/* Sort Movies */}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full md:w-48 h-14 px-4 bg-[#171321] text-gray-300 border border-purple-500/20 rounded-xl outline-none cursor-pointer focus:border-purple-500 transition-all duration-300"
              >
                <option value="">Sort Movies</option>
                <option value="popularity.desc">Most Popular</option>
                <option value="vote_average.desc">Top Rated</option>
                <option value="release_date.desc">Newest First</option>
                <option value="release_date.asc">Oldest First</option>
              </select>

            </div>
          </div>
        </section>


        {/* ---------------- MOVIES SECTION ---------------- */}

        {loading ? (

          // Loading Message
          <p className="text-white text-lg text-center">
            Loading movies...
          </p>

        ) : (

          // Movie Cards Grid
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

            {movie.map((item) => (

              <div
                key={item.id}
                className="group bg-[#15111F] rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-900/20"
              >

                {/* Movie Poster */}
                <div className="relative overflow-hidden">

                  <img
                    src={
                      item.poster_path
                        ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                        : "https://placehold.co/500x750?text=No+Poster"
                    }
                    alt={item.title}
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Movie Rating */}
                  <span className="absolute top-3 right-3 bg-black/80 text-yellow-400 text-xs font-bold px-3 py-2 rounded-lg">
                    ⭐ {item.vote_average.toFixed(1)}
                  </span>

                  {/* Favorite Heart Button */}
                  <button
                    type="button"
                    onClick={() => toggleFavorites(item)}
                    aria-label={
                      favorite.some((fav) => fav.id === item.id)
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    className={`absolute top-3 left-3 z-10 text-2xl transition-all duration-300 hover:scale-125 ${
                      favorite.some((fav) => fav.id === item.id)
                        ? "text-red-500"
                        : "text-white"
                    }`}
                  >
                    ♥
                  </button>

                </div>


                {/* Movie Information */}
                <div className="p-4">

                  {/* Movie Title */}
                  <h3 className="text-white font-semibold text-base truncate group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h3>

                  {/* Release Year */}
                  <p className="text-gray-400 text-sm mt-2">
                    {item.release_date?.slice(0, 4) || "N/A"}
                  </p>

                  {/* Movie Details Link */}
                  <Link
                    to={`/movie/${item.id}`}
                    className="block w-full mt-4 py-2.5 text-center rounded-xl bg-purple-600/15 text-purple-400 font-semibold text-sm border border-purple-500/20 hover:bg-purple-600 hover:text-white hover:border-purple-500 transition-all duration-300"
                  >
                    View Details <span className="ml-2">→</span>
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}
