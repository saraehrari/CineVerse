
import { useEffect, useState } from "react";

export default function Popular() {
  const [popular, setPopular] = useState([]);
  const [loadingpopular, setLoadingpopular] = useState(false);

  useEffect(() => {
    const fetchPopular = async () => {
      setLoadingpopular(true);

      try {
        const response = await fetch(
          "https://api.themoviedb.org/3/person/popular",
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
              accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch popular people");
        }

        const data = await response.json();
        setPopular(data.results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingpopular(false);
      }
    };

    fetchPopular();
  }, []);

  return (
    <main>
      <section className="bg-[#08080C] px-5 sm:px-8 lg:px-12 py-12 md:py-16">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="flex items-end justify-between mb-7">

            <div>
              <p className="text-[#A78BFA] text-xs font-semibold uppercase tracking-[3px] mb-2">
                Meet the stars
              </p>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Popular <span className="text-[#7C3AED]">People.</span>
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Discover the faces behind your favorite movies.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED]"></span>
              The Faces of Cinema
            </div>

          </div>

          {/* Carousel */}
          <div className="relative group/carousel">

            <div
              id="people-carousel"
              className="flex gap-4 overflow-x-auto scroll-smooth py-3 px-1 snap-x snap-mandatory scrollbar-hide"
            >

              {loadingpopular ? (
                <div className="w-full flex justify-center items-center py-16">
                  <div className="w-9 h-9 border-[3px] border-[#7C3AED]/20 border-t-[#7C3AED] rounded-full animate-spin"></div>
                </div>
              ) : (
                popular.slice(0, 15).map((item, index) => (
                  <div
                    key={item.id}
                    className="group min-w-[155px] sm:min-w-[175px] snap-start"
                  >

                    {/* Person Card */}
                    <div className="relative bg-[#121118] border border-white/[0.07] rounded-xl p-3 text-center transition-all duration-300 hover:border-[#7C3AED]/60 hover:bg-[#171321] hover:-translate-y-1">

                      {/* Number */}
                      <span className="absolute top-3 left-3 text-[10px] font-bold text-[#A78BFA]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* Person Image */}
                      <div className="relative w-28 h-28 sm:w-32 sm:h-32 mx-auto mt-3 mb-3 rounded-full p-[2px] bg-[#7C3AED]/40 group-hover:bg-[#A78BFA] transition-colors duration-300">

                        <div className="w-full h-full rounded-full overflow-hidden bg-[#17151F]">
                          <img
                            src={
                              item.profile_path
                                ? `https://image.tmdb.org/t/p/w500${item.profile_path}`
                                : "https://placehold.co/300x400?text=No+Image"
                            }
                            alt={item.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                      </div>

                      {/* Information */}
                      <h3 className="text-white text-sm font-semibold truncate group-hover:text-[#A78BFA] transition-colors">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-[10px] uppercase tracking-wider mt-1">
                        {item.known_for_department || "Entertainment"}
                      </p>

                      {/* Bottom Accent */}
                      <div className="w-7 h-[2px] bg-[#7C3AED] rounded-full mx-auto mt-3 group-hover:w-12 transition-all duration-300"></div>

                    </div>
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
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 w-9 h-9 rounded-full bg-[#17151F] border border-[#7C3AED]/40 text-white text-2xl hover:bg-[#7C3AED] transition-all duration-300 shadow-lg"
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
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 w-9 h-9 rounded-full bg-[#17151F] border border-[#7C3AED]/40 text-white text-2xl hover:bg-[#7C3AED] transition-all duration-300 shadow-lg"
            >
              ›
            </button>

          </div>
        </div>
      </section>
    </main>
  );
}
