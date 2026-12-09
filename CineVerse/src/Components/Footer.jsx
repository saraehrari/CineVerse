
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#100D18] border-t border-white/10 pt-16 pb-6 px-6 md:px-10">

      <div className="max-w-7xl mx-auto">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* Brand */}
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Cine<span className="text-purple-500">Verse.</span>
            </h1>

            <p className="text-gray-400 text-sm leading-7 mt-5 max-w-xs">
              Your ultimate destination for discovering movies,
              exploring stories, and finding your next favorite film.
            </p>

            <p className="text-purple-400 text-xs uppercase tracking-widest mt-6">
              Explore Beyond Imagination
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white font-bold text-lg mb-6">
              Quick Links
            </h2>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <Link to="/" className="hover:text-purple-400 transition-colors">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/Aboutus" className="hover:text-purple-400 transition-colors">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/Explore" className="hover:text-purple-400 transition-colors">
                  Explore Movies
                </Link>
              </li>

              <li>
                <Link to="/Toprated" className="hover:text-purple-400 transition-colors">
                  Top Rated
                </Link>
              </li>

              <li>
                <Link to="/TVShows" className="hover:text-purple-400 transition-colors">
                  TV Shows
                </Link>
              </li>
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h2 className="text-white font-bold text-lg mb-6">
              Discover
            </h2>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <Link to="/favorite" className="hover:text-purple-400 transition-colors">
                  My Favorites
                </Link>
              </li>

              <li>
                <Link to="/Explore" className="hover:text-purple-400 transition-colors">
                  Popular Movies
                </Link>
              </li>

              <li>
                <Link to="/Toprated" className="hover:text-purple-400 transition-colors">
                  Best Rated
                </Link>
              </li>

              <li>
                <Link to="/TVShows" className="hover:text-purple-400 transition-colors">
                  TV Series
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h2 className="text-white font-bold text-lg mb-6">
              Follow Us
            </h2>

            <p className="text-gray-400 text-sm leading-6 mb-5">
              Stay connected and never miss your next cinematic adventure.
            </p>

            <div className="flex items-center gap-3">

         <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-purple-600 hover:text-white transition-all duration-300">
                X
              </a>

              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-purple-600 hover:text-white transition-all duration-300">
                IG
              </a>

              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-purple-600 hover:text-white transition-all duration-300">
                FB
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-center gap-4">

          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} CineVerse. All rights reserved.
          </p>

          <p className="text-gray-500 text-xs">
            Made with <span className="text-purple-500">♥</span> for movie lovers.
          </p>

        </div>

      </div>
    </footer>
  );
}