import React from 'react'
import { Link } from 'react-router-dom'
import { animeList } from '../assets/Animelist'

const Home = () => {
  const featuredAnime = animeList.slice(0, 4)

  return (
    <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 text-white sm:px-6">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-slate-700 bg-slate-950/90 px-6 py-10 shadow-[0_35px_120px_-35px_rgba(15,23,42,0.9)] sm:px-10 sm:py-12">
        <div className="absolute left-0 top-0 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 translate-x-1/2 translate-y-1/2 rounded-full bg-red-600/10 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-3 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-red-300 shadow-sm shadow-red-500/10">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Anime Flix
            </span>

            <div className="max-w-2xl space-y-5">
              <h1 className="text-5xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-6xl">
                Stream your next favorite anime with ease.
              </h1>
              <p className="text-lg leading-8 text-slate-300 sm:text-xl">
                Discover trending series, search instantly, and save shows in your watchlist using a modern dark-themed interface built for anime fans.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/explore"
                className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-red-500 via-pink-500 to-rose-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:opacity-95"
              >
                Explore Anime
              </Link>
              <Link
                to="/watchlist"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950 px-7 py-3 text-sm font-semibold text-slate-100 transition hover:border-red-500"
              >
                View Watchlist
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {featuredAnime.map((anime) => (
              <article key={anime.id} className="overflow-hidden rounded-4xl border border-slate-700 bg-slate-950/95 shadow-xl ring-1 ring-white/5">
                <div className="relative h-56 overflow-hidden">
                  <img src={anime.image} alt={anime.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-semibold text-white">{anime.title}</h2>
                  <p className="mt-2 text-sm text-slate-400">{anime.category}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-700 bg-slate-900/90 p-8 shadow-xl">
          <h2 className="text-3xl font-semibold text-white">Why Anime Flix?</h2>
          <p className="mt-4 text-slate-300">A clean anime hub that makes discovery and saving your favorites fast and fun.</p>

          <div className="mt-8 grid gap-4">
            <div className="rounded-3xl border border-slate-700 bg-slate-950 p-5 shadow-sm shadow-slate-950/30">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Fast search</p>
              <p className="mt-3 text-base text-slate-200">Find anime by title, genre, or description instantly.</p>
            </div>
            <div className="rounded-3xl border border-slate-700 bg-slate-950 p-5 shadow-sm shadow-slate-950/30">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Watchlist ready</p>
              <p className="mt-3 text-base text-slate-200">Save shows with one click and revisit them anytime.</p>
            </div>
            <div className="rounded-3xl border border-slate-700 bg-slate-950 p-5 shadow-sm shadow-slate-950/30">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Dark UI</p>
              <p className="mt-3 text-base text-slate-200">Enjoy a premium anime browsing experience on desktop and mobile.</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-700 bg-slate-900/90 p-8 shadow-xl">
          <h2 className="text-3xl font-semibold text-white">Start watching today</h2>
          <p className="mt-4 text-slate-300">Anime Flix helps you build a better anime queue with curated cards, saved favorites, and smooth navigation.</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-700 bg-slate-950 p-6 shadow-sm shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Series available</p>
              <p className="mt-3 text-3xl font-semibold text-white">{animeList.length}</p>
            </div>
            <div className="rounded-3xl border border-slate-700 bg-slate-950 p-6 shadow-sm shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Ready for any device</p>
              <p className="mt-3 text-3xl font-semibold text-white">Responsive</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home