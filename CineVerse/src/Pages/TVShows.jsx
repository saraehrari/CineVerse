
import Award from "../Components/Award";
import Featured from "../Components/Featured";
import TopTvshows from "../Components/TopTvshows";
import TrendingTVshow from "../Components/TrendingTVshow";


export default function TVShows(){
    return(
       <main>
        <TopTvshows/>
        <TrendingTVshow/>
        <Featured/>
        <Award/>
       </main>
    )
}