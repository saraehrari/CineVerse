import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* STATES */
export default function Explor(){
  const [movie, setMovie] =useState([]);
  const[loading, setLoading] =useState(false)
  const[sort, setSort]= useState('')
  const [search, setSearch] = useState("");

  /*USEEFECT*/
useEffect(() => {
  const fetchMovies = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "https://api.themoviedb.org/3/discover/movie",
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
}, []);


/* FUNCTION SEARCH */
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

/* FUNCTION RESET */




return (
  <section className="min-h-screen bg-[#0B0912] px-8 py-12">
    <div className="max-w-7xl mx-auto">

      <section className="bg-[#0B0912] px-6 pt-16 pb-12">
  <div className="max-w-5xl mx-auto text-center">

    <p className="text-purple-400 uppercase tracking-[4px] text-sm font-semibold mb-4">
      Discover Your Next Movie
    </p>

    <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">
      Find Your <span className="text-purple-500">Favorite</span> Movies
    </h1>

    <p className="text-gray-400 text-base md:text-lg mb-10">
      Search through thousands of movies and discover something amazing.
    </p>

    <div className="relative max-w-2xl mx-auto">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search movies by title..."
        className="w-full h-16 bg-[#171321] text-white
        placeholder-gray-500 text-base
        pl-16 pr-36 rounded-2xl
        border border-purple-500/20
        outline-none
        focus:border-purple-500
        focus:ring-4 focus:ring-purple-500/10
        transition-all duration-300
        shadow-lg shadow-purple-950/20"
      />

      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-purple-400 text-2xl">
        ⌕
      </span>

      <button onClick={handleSearch} className="absolute right-2 top-2 bottom-2 px-6
        bg-purple-600 hover:bg-purple-500
        text-white font-semibold rounded-xl
        transition-all duration-300">
        Search
      </button>

      <button
  onClick={handleReset}
  title="Reset Search"
  className="px-4 py-3 rounded-xl bg-[#171321]
  text-purple-400 border border-purple-500/20
  hover:bg-purple-600 hover:text-white
  transition-all duration-300
  active:scale-95"
>
  <span className="text-xl">↻</span>
</button>s
    </div>

  </div>
</section>

      {loading ? (
        <p className="text-white text-lg">Loading movies...</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

          {movie.map((item) => (
            <div
              key={item.id}
              className="group bg-[#15111F] rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-900/20"
            >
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

                <span className="absolute top-3 right-3 bg-black/80 text-yellow-400 text-xs font-bold px-3 py-2 rounded-lg">
                  ⭐ {item.vote_average.toFixed(1)}
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-white font-semibold text-base truncate group-hover:text-purple-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm mt-2">
                  {item.release_date?.slice(0, 4) || "N/A"}
                </p>

            <Link
                to={`/movie/${item.id}`}
                className="block w-full mt-4 py-2.5 text-center rounded-xl
                bg-purple-600/15 text-purple-400 font-semibold text-sm
                border border-purple-500/20
                hover:bg-purple-600 hover:text-white
                hover:border-purple-500
                transition-all duration-300"
                >
                  View Details
               <span className="ml-2">→</span>
        </Link>

 
              </div>

            <div/>
     

</div>

           
          ))}

        </div>
      )}

    </div>
  </section>
);}