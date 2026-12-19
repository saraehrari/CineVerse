

import { useState } from "react";
import { Route, Routes } from "react-router-dom";

// Import Pages
import Home from "./Pages/Home";
import Explore from "./Pages/Explore";
import MovieDetails from "./Pages/MovieDetails";
import TVShows from "./Pages/TVShows";
import Favorite from "./Pages/Favorite";

// Import Components
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import TVShowDetails from "./Components/TVShowdeatils"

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

      {/* TV Show Details Page */}
       <Route path="/TVShowDetails/:id" element={<TVShowDetails />} />
      </Routes>
       <Footer />
    </div>
   
  );
}

export default App;
