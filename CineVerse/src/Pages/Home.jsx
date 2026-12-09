


import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../Components/Footer";


export default function Home() {
  const [movie, setMovie] = useState([]);
  const [loading, setLoading] = useState(false);

  const [upcoming, setUpcoming] = useState([]);
  const [upcomingLoading, setUpcomingLoading] = useState(false);
  const [popular, setPopular] = useState([]);
  const [loadingpopular, setLoadingpopular] = useState(false)
  const [toppicksmovie, setToppicksMovie]= useState([]);
  const [loadingtoppicks, setToppicksloading] = useState(false)


  const genres = [
    { id: 28, name: "Action", icon: "⚔" },
    { id: 35, name: "Comedy", icon: "♜" },
    { id: 10749, name: "Romance", icon: "♡" },
    { id: 27, name: "Horror", icon: "☠" },
    { id: 878, name: "Sci-Fi", icon: "◎" },
    { id: 16, name: "Animation", icon: "✦" },
  ];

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

   // Popular People API
  useEffect(() => {
    const fetchPopular = async () => {
      setLoadingpopular(true)
      try {
        const response =await fetch(
          `https://api.themoviedb.org/3/person/popular`,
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
        setPopular(data.results);
      } catch (error) {
        console.error(error);
      }
      finally{
        setLoadingpopular(false)
      }
    };

    fetchPopular();
  }, []);

  {/*Top Picks Movie*/}
   useEffect(() => {
    const fetchTopPicks = async () => {
      setToppicksloading(true)
      try {
        const response =await fetch(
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
        setToppicksMovie(data.results);
      } catch (error) {
        console.error(error);
      }
      finally{
        setToppicksloading(false)
      }
    };

    fetchTopPicks();
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-center overflow-hidden bg-[#0B0912]">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://image.tmdb.org/t/p/original/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg')",
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0912] via-[#0B0912]/80 to-transparent"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-24">
          <span className="inline-block text-purple-400 text-sm font-semibold tracking-[3px] mb-5">
            YOUR NEXT FAVORITE MOVIE STARTS HERE
          </span>

          <h1 className="text-5xl md:text-7xl font-bold text-white max-w-3xl leading-tight">
            Discover Movies.
            <br />
            Experience
            <span className="text-purple-400"> Stories.</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-xl mt-6 leading-8">
            Explore thousands of movies and TV shows, discover new
            favorites, and find your next unforgettable watch.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              to="/explore"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl font-semibold transition duration-300"
            >
              Explore Movies →
            </Link>

            <Link
              to="/top-rated"
              className="border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-semibold transition duration-300"
            >
              Top Rated Movies
            </Link>
          </div>
        </div>
      </section>

      {/* Find By Genre */}
      <section className="bg-[#0B0912] px-8 py-8">
        <div className="max-w-7xl mx-auto flex items-center gap-8">

          {/* Genre Label */}
          <div className="min-w-fit flex flex-col gap-1.5 border-l-2 border-purple-500 pl-4">
            <span className="text-purple-400 text-[10px] uppercase tracking-[3px] font-bold">
              Discover
            </span>

            <h3 className="text-white text-sm font-bold tracking-wide leading-5">
              Find by
              <span className="block text-purple-400">Genre</span>
            </h3>
          </div>

          {/* Genre List */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {genres.map((genre) => (
              <Link
                key={genre.id}
                to={`/Explore?genre=${genre.id}`}
                className="group flex items-center gap-2.5 px-5 py-3 rounded-full border border-white/15 bg-white/[0.02] text-gray-300 whitespace-nowrap transition-all duration-300 hover:border-purple-500/70 hover:bg-purple-600/10 hover:text-white"
              >
                <span className="text-purple-400 text-lg group-hover:scale-110 transition-transform">
                  {genre.icon}
                </span>

                <span className="text-sm font-medium">
                  {genre.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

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



{/* Top Rated Movies */}
<section className="bg-[#0B0912] px-6 md:px-10 py-12">
  
{/* Heading */}
<div className="flex items-center justify-between mb-7">
  <h1 className="text-white text-2xl md:text-3xl font-bold">
    Top Rated Movies
  </h1>

  <Link
    to="/Toprated"
    className="text-purple-400 hover:text-purple-300 font-semibold text-sm md:text-base flex items-center gap-2 transition-colors duration-300"
  >
    View All Movies
    <span>→</span>
  </Link>
</div>

    {loadingtoppicks ? (
      <div className="flex flex-col justify-center items-center py-16 gap-4">
        <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

        <p className="text-purple-300 text-sm animate-pulse">
          Loading Top Rated Movies...
        </p>
      </div>
    ) : (
      <div className="flex gap-5 overflow-x-auto pb-5 snap-x snap-mandatory scrollbar-hide">

        {toppicksmovie.slice(0, 10).map((item) => (
          <div
            key={item.id}
            className="group min-w-[190px] sm:min-w-[220px] md:min-w-[230px] snap-start cursor-pointer"
          >

            {/* Movie Poster */}
            <div className="h-[290px] md:h-[325px] overflow-hidden rounded-2xl bg-[#171321]">
              <img
                src={
                  item.poster_path
                    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                    : `https://image.tmdb.org/t/p/w780${item.backdrop_path}`
                }
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Movie Title */}
            <h2 className="text-white text-center font-semibold text-base mt-3 group-hover:text-purple-400 transition-colors duration-300 truncate">
              {item.title}
            </h2>
          </div>
        ))}

      </div>
    )}
  
</section>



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
{/* Popular People */}

<section className="bg-[#0B0912] px-8 py-20">
  <div className="max-w-7xl mx-auto">

    {/* Heading */}
    <div className="mb-10">
      <p className="text-purple-400 uppercase tracking-[4px] text-xs font-bold mb-3">
        MEET THE STARS
      </p>

      <h2 className="text-4xl md:text-5xl font-extrabold text-white">
        Popular <span className="text-purple-500">People</span>
      </h2>

      <p className="text-gray-400 mt-3">
        Discover the faces behind your favorite movies.
      </p>
    </div>

    {/* Carousel and Buttons */}
    <div className="relative">

      {/* People Carousel */}
      <div
        id="people-carousel"
        className="flex gap-8 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
      >
        {loadingpopular ? (
          <div className="flex flex-col justify-center items-center py-16 gap-4">
            <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>

            <p className="text-purple-300 text-sm animate-pulse">
              Loading popular people...
            </p>
          </div>
        ) : (
          popular.slice(0, 15).map((item) => (
            <div
              key={item.id}
              className="group min-w-[160px] sm:min-w-[190px] flex flex-col items-center snap-start"
            >

              {/* Circular Image */}
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-white/10 group-hover:border-purple-500 transition-all duration-500 shadow-lg group-hover:shadow-purple-500/30">

                <img
                  src={
                    item.profile_path
                      ? `https://image.tmdb.org/t/p/w500${item.profile_path}`
                      : "https://placehold.co/300x400?text=No+Image"
                  }
                  alt={item.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />

              </div>

              {/* Person Information */}
              <h3 className="text-white font-bold text-base text-center mt-5 group-hover:text-purple-400 transition-colors">
                {item.name}
              </h3>

              <p className="text-purple-300 text-xs mt-2 uppercase tracking-wider text-center">
                {item.known_for_department || "Entertainment"}
              </p>

            </div>
          ))
        )}
      </div>

      {/* Previous Button */}
      <button
        onClick={() =>
          document.getElementById("people-carousel").scrollBy({
            left: -350,
            behavior: "smooth",
          })
        }
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-14 h-20 rounded-md flex items-center justify-center bg-black/60 backdrop-blur-sm border border-white/30 text-white text-4xl hover:bg-purple-600/80 hover:border-purple-400 transition-all duration-300"
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        onClick={() =>
          document.getElementById("people-carousel").scrollBy({
            left: 350,
            behavior: "smooth",
          })
        }
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-14 h-20 rounded-md flex items-center justify-center bg-black/60 backdrop-blur-sm border border-white/30 text-white text-4xl hover:bg-purple-600/80 hover:border-purple-400 transition-all duration-300"
      >
        ›
      </button>

    </div>
  </div>
</section>

<Footer/>

</main>
  )};