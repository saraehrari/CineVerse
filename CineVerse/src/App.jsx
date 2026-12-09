

import { useState } from "react";
import { Route, Routes } from "react-router-dom";

// Import Pages
import Home from "./Pages/Home";
import Explore from "./Pages/Explore";
import MovieDetails from "./Pages/MovieDetails";
import Toprated from "./Pages/Toprated";
import TVShows from "./Pages/TVShows";
import Favorite from "./Pages/Favorite";

// Import Components
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

function App() {

  // Shared Favorites State
  const [favorite, setFavorite] = useState([]);

  return (
    <div>

      {/* Navigation Bar */}
      <Navbar />

      {/* Application Routes */}
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />


        {/* Explore Page - Pass Favorites as Props */}
        <Route
          path="/Explore"
          element={
            <Explore
              favorite={favorite}
              setFavorite={setFavorite}
            />
          }
        />

        {/* Movie Details Page */}
        <Route
          path="/movie/:id"
          element={<MovieDetails />}
        />

        {/* Top Rated Movies Page */}
        <Route
          path="/Toprated"
          element={<Toprated />}
        />

        {/* TV Shows Page */}
        <Route
          path="/TVShows"
          element={<TVShows />}
        />

        {/* Favorite Page - Receive Saved Movies */}
        <Route
          path="/favorite"
          element={<Favorite favorite={favorite} />}
        />

      </Routes>
       <Footer />
    </div>
   
  );
}

export default App;
