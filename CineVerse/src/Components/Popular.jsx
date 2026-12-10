import { useEffect, useState } from "react";


export default function Popular(){
  const [popular, setPopular] = useState([]);
  const [loadingpopular, setLoadingpopular] = useState(false);

  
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

  return(
    <main>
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
    </main>
  )
}