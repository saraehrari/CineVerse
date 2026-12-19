
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function TVShowDetails() {
  const { id } = useParams();

  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchTVShow = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/tv/${id}`,
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
              accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch TV show details!");
        }

        const data = await response.json();
        setShow(data);

      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTVShow();

    return () => controller.abort();
  }, [id]);

  return (
    <section className="min-h-screen bg-[#0B0912] text-white">

      {loading ? (
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-purple-400 text-xl animate-pulse">
            Loading TV show details...
          </p>
        </div>

      ) : error ? (
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-red-400 text-lg">{error}</p>
        </div>

      ) : show ? (
        <>
          {/* TV Show Backdrop */}
          <div className="relative w-full h-[500px]">

            {show.backdrop_path && (
              <img
                src={`https://image.tmdb.org/t/p/original${show.backdrop_path}`}
                alt={show.name}
                className="w-full h-full object-cover"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0912] via-[#0B0912]/50 to-black/20"></div>

            <div className="absolute bottom-0 left-0 w-full px-8 md:px-16 pb-10">
              <p className="text-purple-400 uppercase tracking-[4px] text-sm font-semibold mb-3">
                TV Show Details
              </p>

              <h1 className="text-4xl md:text-6xl font-bold">
                {show.name}
              </h1>
            </div>
          </div>

          {/* TV Show Information */}
          <div className="max-w-7xl mx-auto px-8 md:px-16 py-10">

            <div className="flex flex-col md:flex-row gap-10">

              {/* Poster */}
              <div className="w-full md:w-[300px] shrink-0">
                {show.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                    alt={show.name}
                    className="w-full rounded-2xl shadow-2xl shadow-purple-900/20 border border-white/10"
                  />
                ) : (
                  <div className="aspect-[2/3] bg-[#171321] rounded-2xl flex items-center justify-center text-gray-500">
                    No Poster Available
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-4 mb-6">

                  <span className="text-yellow-400 font-bold text-lg">
                    ★ {show.vote_average?.toFixed(1) || "N/A"}
                  </span>

                  <span className="text-gray-400">
                    {show.first_air_date || "First air date unavailable"}
                  </span>

                  <span className="text-gray-400">
                    {show.number_of_seasons || 0} Seasons
                  </span>

                  <span className="text-gray-400">
                    {show.number_of_episodes || 0} Episodes
                  </span>

                </div>

                {/* Genres */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {show.genres?.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-4 py-2 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>

                {/* Tagline */}
                {show.tagline && (
                  <p className="text-purple-300 italic text-lg mb-5">
                    "{show.tagline}"
                  </p>
                )}

                {/* Overview */}
                <h2 className="text-2xl font-bold mb-4">
                  Overview
                </h2>

                <p className="text-gray-400 leading-8 text-base md:text-lg mb-10">
                  {show.overview || "No overview available."}
                </p>

                {/* Additional Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                  <div className="bg-[#171321] border border-white/5 rounded-xl p-5">
                    <p className="text-gray-500 text-sm mb-2">
                      Original Language
                    </p>
                    <p className="text-white font-semibold uppercase">
                      {show.original_language || "N/A"}
                    </p>
                  </div>

                  <div className="bg-[#171321] border border-white/5 rounded-xl p-5">
                    <p className="text-gray-500 text-sm mb-2">
                      Status
                    </p>
                    <p className="text-white font-semibold">
                      {show.status || "N/A"}
                    </p>
                  </div>

                  <div className="bg-[#171321] border border-white/5 rounded-xl p-5">
                    <p className="text-gray-500 text-sm mb-2">
                      Type
                    </p>
                    <p className="text-white font-semibold">
                      {show.type || "N/A"}
                    </p>
                  </div>

                  <div className="bg-[#171321] border border-white/5 rounded-xl p-5">
                    <p className="text-gray-500 text-sm mb-2">
                      Networks
                    </p>
                    <p className="text-white font-semibold">
                      {show.networks?.map((network) => network.name).join(", ") || "N/A"}
                    </p>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-400">TV show not found.</p>
        </div>
      )}

      {/* Back to TV Shows */}
      <div className="flex justify-center mt-8">
        <Link
          to="/TVShows"
          className="group flex items-center justify-center gap-4
          w-full max-w-md py-5 pt-4 mt-4 mb-14
          bg-[#171321] text-purple-300
          border-2 border-purple-500/40
          rounded-2xl font-semibold text-lg
          shadow-[0_0_20px_rgba(168,85,247,0.12)]
          hover:bg-purple-600/15
          hover:border-purple-400
          hover:text-white
          hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]
          transition-all duration-300"
        >
          <span className="text-2xl group-hover:-translate-x-2 transition-transform duration-300">
            ←
          </span>
          Back to TV Shows
        </Link>
      </div>

    </section>
  );
}

