export default function Favorite({favorite}){
  
  
  
  
  return(
  <section className="min-h-screen bg-[#0B0912] text-white py-12 px-8 #0B0912">
    <h1 className="text-4xl font-bold text-center mb-4">
    My Favorite Page</h1>
   <p className="text-gray-400 text-center text-lg">Here You Can Save Your Favorite</p>


  {favorite.map((item) => (
  <div key={item.id}>
    <img
      src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
      alt={item.title}
    />
    <h2>{item.title}</h2>
  </div>
))}
  </section>
    )
}