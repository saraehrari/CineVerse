import { Link } from "react-router-dom";


export default function Genre(){
    const genres = [
        { id: 28, name: "Action", icon: "⚔" },
        { id: 35, name: "Comedy", icon: "♜" },
        { id: 10749, name: "Romance", icon: "♡" },
        { id: 27, name: "Horror", icon: "☠" },
        { id: 878, name: "Sci-Fi", icon: "◎" },
        { id: 16, name: "Animation", icon: "✦" },
      ];

      return(
        <main>
            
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
        </main>
      )
}