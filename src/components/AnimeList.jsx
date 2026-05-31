import React from 'react'

export const AnimeList = ({ animeList, watchListIds = [], onToggleWatchlist }) => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {animeList.map((anime) => {
        const isSaved = watchListIds.includes(anime.id)

        return (
          <article
            key={anime.id}
            className="group relative overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)] transition duration-500 ease-out hover:-translate-y-1 hover:border-red-500 hover:shadow-[0_40px_110px_-35px_rgba(248,113,113,0.24)]"
          >
            <div className="relative overflow-hidden">
              <img
                src={anime.image}
                alt={anime.title}
                className="h-64 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3">
                <span className="rounded-full bg-black/65 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">
                  {anime.category}
                </span>
                {isSaved && (
                  <span className="rounded-full bg-red-600/95 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white shadow-sm shadow-red-500/30">
                    Saved
                  </span>
                )}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4 pb-3">
                <div>
                  <h2 className="text-2xl font-semibold text-white">{anime.title}</h2>
                  <p className="mt-2 text-sm text-slate-400">{anime.description.slice(0, 96)}...</p>
                </div>
                <div className="rounded-full bg-red-600 px-3 py-1 text-sm font-semibold text-white shadow-sm shadow-red-500/20">
                  {anime.rating}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-800 bg-slate-950 px-5 py-4 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-medium text-slate-200">{anime.episodes} episodes</span>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onToggleWatchlist(anime.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ease-out ${
                    isSaved
                      ? 'bg-slate-700 text-white hover:bg-slate-600'
                      : 'bg-linear-to-r from-red-600 to-pink-500 text-white hover:opacity-95'
                  }`}
                >
                  {isSaved ? 'Remove' : 'Add to watchlist'}
                </button>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
