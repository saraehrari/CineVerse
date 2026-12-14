
import Hero from "../Components/Hero";
import Trending from "../Components/Trending";
import TopRated from "../Components/TopRated";
import Upcoming from "../Components/Upcoming";
import Popular from "../Components/Popular";
import Genre from "../Components/Genre";
import PopularTvshows from "../Components/PopularTvshows";

export default function Home() {
  return (
    <main>

      <Hero/>
      <Genre/>
       <Trending/>
       <TopRated/>
         <PopularTvshows/>
      <Upcoming/>
     <Popular/>

</main>
  )};