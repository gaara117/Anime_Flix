import React from 'react'
import { Link } from 'react-router-dom'
import { AnimeList } from '../components/AnimeList'
import { animeList } from '../assets/Animelist'
import { useLocalStorage } from '../hooks/useLocalStorage'

const WatchList = () => {
  const [watchListIds, setWatchListIds] = useLocalStorage('anime-flix-watchlist', [])
  const favorites = animeList.filter((anime) => watchListIds.includes(anime.id))

  const toggleWatchlist = (animeId) => {
    setWatchListIds((prev) => prev.filter((id) => id !== animeId))
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
      <section className="mb-8 rounded-3xl border border-slate-700 bg-slate-800/80 p-8 shadow-xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-white">Your Watchlist</h1>
          <p className="mt-3 text-slate-300">
            Save anime you want to revisit, and remove titles as you continue watching.
          </p>
        </div>
      </section>

      {favorites.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-600 bg-slate-900/80 p-10 text-center text-slate-300">
          <p className="text-xl font-semibold text-white">Your watchlist is empty.</p>
          <p className="mt-3 text-slate-400">Add titles from the Explore page to build your list.</p>
          <Link
            to="/explore"
            className="mt-6 inline-flex rounded-3xl bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
          >
            Browse Anime
          </Link>
        </div>
      ) : (
        <AnimeList
          animeList={favorites}
          watchListIds={watchListIds}
          onToggleWatchlist={toggleWatchlist}
        />
      )}
    </div>
  )
}

export default WatchList