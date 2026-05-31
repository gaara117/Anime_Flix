import React, { useMemo } from 'react'
import { AnimeList } from '../components/AnimeList'
import { animeList } from '../assets/Animelist'
import { useLocalStorage } from '../hooks/useLocalStorage'

const Explore = () => {
  const [query, setQuery] = React.useState('')
  const [watchListIds, setWatchListIds] = useLocalStorage('anime-flix-watchlist', [])

  const filteredList = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase()
    if (!lowerQuery) return animeList

    return animeList.filter((anime) =>
      [anime.title, anime.category, anime.description].join(' ').toLowerCase().includes(lowerQuery),
    )
  }, [query])

  const toggleWatchlist = (animeId) => {
    setWatchListIds((prev) =>
      prev.includes(animeId) ? prev.filter((id) => id !== animeId) : [...prev, animeId],
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 text-white sm:px-6">
      <section className="mb-8 overflow-hidden rounded-[2.5rem] border border-slate-700/60 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-8 shadow-[0_35px_100px_-35px_rgba(15,23,42,0.85)] transition-all duration-500">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-600/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-red-400 shadow-sm shadow-red-500/10 transition duration-300">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Featured
            </div>
            <div>
              <h1 className="text-5xl font-bold leading-tight text-white sm:text-6xl">Explore Anime</h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                Search through top anime picks, filter by genre, and save the series you want to watch next.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-700/50 bg-slate-950/90 p-5 text-sm text-slate-300 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.9)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_25px_70px_-30px_rgba(248,113,113,0.22)]">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Anime total</p>
                <p className="mt-3 text-3xl font-semibold text-white">{animeList.length}</p>
              </div>
              <div className="rounded-3xl border border-slate-700/50 bg-slate-950/90 p-5 text-sm text-slate-300 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.9)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_25px_70px_-30px_rgba(248,113,113,0.22)]">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Saved</p>
                <p className="mt-3 text-3xl font-semibold text-white">{watchListIds.length}</p>
              </div>
              <div className="rounded-3xl border border-slate-700/50 bg-slate-950/90 p-5 text-sm text-slate-300 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.9)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_25px_70px_-30px_rgba(248,113,113,0.22)]">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Quick search</p>
                <p className="mt-3 text-3xl font-semibold text-white">Fast results</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-950/90 p-6 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.8)] ring-1 ring-white/5 transition duration-500 hover:shadow-[0_35px_90px_-30px_rgba(248,113,113,0.16)]">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-500">Browse anime</p>
            <label className="relative block">
              <span className="sr-only">Search anime</span>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search title, genre, description"
                className="w-full rounded-[1.75rem] border border-slate-700 bg-slate-900/90 py-4 pl-12 pr-5 text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
              />
            </label>

            <div className="mt-6 grid gap-3">
              <div className="rounded-3xl bg-slate-900/80 p-4 text-slate-300 ring-1 ring-white/5">
                <p className="text-sm text-slate-400">Current filter</p>
                <p className="mt-2 text-base text-white">{query || 'Showing all anime'}</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 text-slate-300 ring-1 ring-white/5">
                <p className="text-sm text-slate-400">Results</p>
                <p className="mt-2 text-base text-white">{filteredList.length} title{filteredList.length === 1 ? '' : 's'} found</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {filteredList.length > 0 ? (
        <AnimeList
          animeList={filteredList}
          watchListIds={watchListIds}
          onToggleWatchlist={toggleWatchlist}
        />
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-600 bg-slate-900/80 p-8 text-center text-slate-300">
          No anime found for “{query}”. Try another keyword like action, fantasy, or demon.
        </div>
      )}
    </div>
  )
}

export default Explore