
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  const [movies, setMovies] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [trailers, setTrailers] = useState({});
  const [loading, setLoading] = useState(true);

  const token = import.meta.env.VITE_TMDB_TOKEN;

  // Fetch trending movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(
          "https://api.themoviedb.org/3/trending/movie/week",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              accept: "application/json",
            },
          }
        );

        const data = await response.json();
        const featuredMovies = (data.results || []).slice(0, 5);

        setMovies(featuredMovies);

        // Fetch trailers for each movie
        const trailerResults = await Promise.all(
          featuredMovies.map(async (movie) => {
            try {
              const res = await fetch(
                `https://api.themoviedb.org/3/movie/${movie.id}/videos`,
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                    accept: "application/json",
                  },
                }
              );

              const videoData = await res.json();

              const trailer = videoData.results?.find(
                (video) =>
                  video.site === "YouTube" &&
                  video.type === "Trailer" &&
                  video.official
              ) || videoData.results?.find(
                (video) =>
                  video.site === "YouTube" &&
                  video.type === "Trailer"
              );

              return {
                id: movie.id,
                key: trailer?.key || null,
              };
            } catch {
              return { id: movie.id, key: null };
            }
          })
        );

        const trailerMap = {};
        trailerResults.forEach((item) => {
          trailerMap[item.id] = item.key;
        });

        setTrailers(trailerMap);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [token]);

  // Automatic carousel
  useEffect(() => {
    if (movies.length < 2) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % movies.length);
    }, 12000);

    return () => clearInterval(interval);
  }, [movies]);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % movies.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? movies.length - 1 : prev - 1
    );
  };

  if (loading) {
    return (
      <section className="h-[650px] bg-[#08080C] flex items-center justify-center">
        <div className="text-purple-400 animate-pulse text-lg">
          Loading CineVerse...
        </div>
      </section>
    );
  }

  if (!movies.length) return null;

  const movie = movies[activeIndex];
  const trailerKey = trailers[movie.id];

  return (
    <section className="relative h-[650px] md:h-[750px] bg-[#08080C] overflow-hidden">

      {/* Video Background */}
      <div className="absolute inset-0">
        {trailerKey ? (
          <iframe
            key={trailerKey}
            className="absolute top-1/2 left-1/2 w-[180%] h-[180%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}&playsinline=1&rel=0`}
            title={`${movie.title} trailer`}
            allow="autoplay; encrypted-media"
          />
        ) : (
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#08080C] via-[#08080C]/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-transparent to-[#08080C]/30" />

      {/* Movie Information */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-12 flex items-center">
        <div className="max-w-2xl pt-10">

          <p className="text-purple-400 uppercase tracking-[5px] text-sm font-semibold mb-5">
            Featured Movie
          </p>

          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            {movie.title}
          </h1>

          <div className="flex items-center gap-4 text-gray-300 text-sm mb-5">
            <span>
              {movie.release_date?.slice(0, 4)}
            </span>
            <span className="text-purple-400">★</span>
            <span>{movie.vote_average?.toFixed(1)} / 10</span>
            <span className="border border-white/20 px-3 py-1 rounded">
              Movie
            </span>
          </div>

          <p className="text-gray-300 text-base md:text-lg leading-8 mb-8 line-clamp-3">
            {movie.overview}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {trailerKey && (
              <a
                href={`https://www.youtube.com/watch?v=${trailerKey}`}
                target="_blank"
                rel="noreferrer"
                className="bg-purple-600 hover:bg-purple-700 text-white px-7 py-3.5 rounded-lg font-semibold transition"
              >
                ▶ Watch Trailer
              </a>
            )}

            <Link
              to={`/movie/${movie.id}`}
              className="border border-white/30 hover:border-purple-400 hover:bg-white/10 text-white px-7 py-3.5 rounded-lg font-semibold transition"
            >
              More Details
            </Link>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-9 right-6 md:right-12 z-20 flex items-center gap-4">

        <span className="text-gray-400 text-sm">
          {String(activeIndex + 1).padStart(2, "0")} / {String(movies.length).padStart(2, "0")}
        </span>

        <button
          onClick={prevSlide}
          className="w-11 h-11 rounded-full border border-white/30 text-white hover:bg-purple-600 hover:border-purple-600 transition"
          aria-label="Previous movie"
        >
          ←
        </button>

        <button
          onClick={nextSlide}
          className="w-11 h-11 rounded-full border border-white/30 text-white hover:bg-purple-600 hover:border-purple-600 transition"
          aria-label="Next movie"
        >
          →
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-6 md:left-12 z-20 flex gap-2">
        {movies.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${item.title}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-10 bg-purple-500"
                : "w-4 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

    </section>
  );
}
