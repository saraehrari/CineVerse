import { Link } from "react-router-dom";

export default function Favorite({favorite}){
  
  return(
  <section className="min-h-screen bg-[#0B0912] text-white py-12 px-8 #0B0912">
    <h1 className="text-4xl font-bold text-center mb-4">
    My Favorite Page</h1>
   <p className="text-gray-400 text-center text-lg">Here You Can Save Your Favorite</p>


<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
  {favorite.map((item) => (
    <div
      key={item.id}
      className="group relative overflow-hidden rounded-2xl bg-[#15111f] border border-white/10 shadow-xl shadow-purple-950/10 transition-all duration-500 hover:-translate-y-3 hover:border-purple-500/50 hover:shadow-purple-900/30"
    >
      {/* Movie Poster */}
      <div className="relative overflow-hidden">
        <img
          src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
          alt={item.title}
          className="w-full h-[390px] object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0912] via-transparent to-black/20 opacity-90" />

        {/* Favorite Heart */}
        <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/10">
          <span className="text-red-500 text-2xl">♥</span>
        </div>

        {/* Rating */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <span className="text-yellow-400">★</span>
          <span className="text-white text-sm font-semibold">
            {item.vote_average?.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Movie Information */}
      <div className="p-5">
        <h2 className="text-white text-xl font-bold truncate group-hover:text-purple-400 transition-colors duration-300">
          {item.title}
        </h2>

        <p className="text-gray-500 text-sm mt-2">
          {item.release_date?.slice(0, 4) || "Release date unavailable"}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs uppercase tracking-[2px] text-purple-400 font-semibold">
            Your Collection
          </span>
          
          
          <Link
            to={`/movie/${item.id}`}
            className="text-purple-400 text-xl hover:translate-x-2 transition-all duration-300"
>
  →
</Link>
                  

        </div>
      </div>
    </div>
  ))}
</div>

  </section>
    )
}