import React from 'react'
import { NavLink } from 'react-router-dom'

const navLinkClasses = ({ isActive }) =>
  `transition-colors duration-200 ${isActive ? 'text-red-500' : 'text-white hover:text-red-500'}`

const Header = () => {
  return (
    <div className="fixed inset-x-0 top-0 z-10 bg-[#090820] backdrop-blur-xl border-b border-slate-200/10 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4 sm:px-6">
        <NavLink to="/" className="text-white font-semibold text-xl">
          <span className="text-red-600">Anime</span>Flix
        </NavLink>

        <nav>
          <ul className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <li>
              <NavLink to="/" className={navLinkClasses} end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/explore" className={navLinkClasses}>
                Explore
              </NavLink>
            </li>
            <li>
              <NavLink to="/watchlist" className={navLinkClasses}>
                WatchList
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={navLinkClasses}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default Header