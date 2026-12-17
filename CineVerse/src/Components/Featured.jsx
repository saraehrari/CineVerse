
import { useEffect, useState } from "react";

export default function Featured() {
  const [featured, setFeatured] = useState([]);
  const [loadingfeatured, setLoadingFeatured] = useState(false);

  useEffect(() => {
    const fetchFeatured = async () => {
      setLoadingFeatured(true);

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
        setFeatured(data.results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingFeatured(false);
      }
    };

    fetchFeatured();
  }, []);

  const show = featured[0];

  return (
    <section className="bg-[#0B0912] px-5 sm:px-8 lg:px-12 py-20">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex items-center gap-3 mb-10">
          <span className="w-10 h-[2px] bg-purple-500"></span>
          <p className="text-purple-400 uppercase tracking-[4px] text-xs font-bold">
            CINEVERSE SPOTLIGHT
          </p>
        </div>

        {loadingfeatured ? (
          <div className="flex justify-center py-24">
            <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
          </div>

        ) : show ? (

          <>
            {/* Featured Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              {/* Left Content */}
              <div className="lg:col-span-5 relative">

                <p className="text-purple-500/30 text-8xl md:text-9xl font-black">
                  01
                </p>

                <div className="-mt-7 relative z-10">

                  <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-wider">
                    Featured Series
                  </span>

                  <h1 className="text-white text-4xl md:text-5xl xl:text-6xl font-extrabold leading-tight mt-6">
                    {show.name}
                  </h1>

                  <div className="flex items-center gap-5 mt-5 text-sm">

                    <span className="text-yellow-400 font-bold">
                      ★ {show.vote_average?.toFixed(1)}
                    </span>

                    <span className="text-gray-400">
                      {show.first_air_date?.slice(0, 4)}
                    </span>

                    <span className="text-purple-400">
                      TV Series
                    </span>

                  </div>

                  <p className="text-gray-400 text-sm md:text-base leading-7 mt-6 max-w-lg line-clamp-4">
                    {show.overview}
                  </p>

                  <a
                    href={`https://www.themoviedb.org/tv/${show.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 mt-8 text-white font-semibold group"
                  >
                    Explore Series

                    <span className="w-9 h-9 flex items-center justify-center rounded-full bg-purple-600 group-hover:bg-purple-500 group-hover:translate-x-1 transition-all">
                      →
                    </span>
                  </a>

                </div>
              </div>

              {/* Right Image */}
              <div className="lg:col-span-7 relative">

                <div className="relative h-[350px] sm:h-[450px] lg:h-[520px] rounded-[28px] overflow-hidden border border-white/10">

                  <img
                    src={
                      show.backdrop_path
                        ? `https://image.tmdb.org/t/p/original${show.backdrop_path}`
                        : `https://image.tmdb.org/t/p/w500${show.poster_path}`
                    }
                    alt={show.name}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0912]/80 via-transparent to-black/10"></div>

                  <div className="absolute bottom-7 left-7">
                    <p className="text-purple-300 text-xs font-bold uppercase tracking-[3px]">
                      Discover Something New
                    </p>
                    <h2 className="text-white text-2xl md:text-3xl font-bold mt-2">
                      Your Next Obsession.
                    </h2>
                  </div>

                </div>

                {/* Floating Poster */}
                <div className="absolute -bottom-8 -left-5 sm:-left-8 w-28 sm:w-36 p-2 bg-[#171321] rounded-2xl border border-purple-500/30 shadow-2xl rotate-[-5deg]">

                  <img
                    src={
                      show.poster_path
                        ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
                        : "/placeholder.png"
                    }
                    alt={show.name}
                    className="w-full h-40 sm:h-48 object-cover rounded-xl"
                  />

                </div>

              </div>

            </div>

            {/* More Series */}
            <div className="mt-20">

              <div className="flex justify-between items-center mb-7">
                <h2 className="text-white text-xl md:text-2xl font-bold">
                  More to <span className="text-purple-500">Explore.</span>
                </h2>

                <span className="text-gray-500 text-xs">
                  DISCOVER MORE SERIES
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

                {featured.slice(1, 4).map((item) => (
                  <a
                    key={item.id}
                    href={`https://www.themoviedb.org/tv/${item.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 bg-[#171321] border border-white/[0.06] hover:border-purple-500/40 rounded-2xl p-3 transition-all duration-300"
                  >

                    <img
                      src={
                        item.poster_path
                          ? `https://image.tmdb.org/t/p/w185${item.poster_path}`
                          : "/placeholder.png"
                      }
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg"
                    />

                    <div className="min-w-0">
                      <h3 className="text-white text-sm font-bold truncate group-hover:text-purple-400 transition-colors">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-xs mt-2">
                        ★ {item.vote_average?.toFixed(1)}
                      </p>


                    </div>

                  </a>
                ))}

              </div>

            </div>
          </>

        ) : (
          <p className="text-gray-400 text-center py-16">
            No featured series found.
          </p>
        )}

      </div>
    </section>
  );
}

