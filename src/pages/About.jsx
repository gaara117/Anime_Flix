import React from 'react'

const About = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-14 pt-6 text-white">
      <div className="rounded-[2rem] border border-slate-700 bg-slate-800/80 p-8 shadow-2xl sm:p-10">
        <h1 className="text-4xl font-bold text-white">About Anime Flix</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          Anime Flix is a fan-style React application built to showcase a modern anime browsing experience. It uses React Router for navigation, Tailwind CSS for styling, and localStorage to remember your watchlist between visits.
        </p>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-700 bg-slate-950 p-6">
            <h2 className="text-2xl font-semibold text-white">What you can do</h2>
            <ul className="mt-5 space-y-4 text-slate-300">
              <li>Search anime instantly by title, category, or description.</li>
              <li>Add or remove anime from your watchlist with one click.</li>
              <li>Browse top series in a sleek dark-themed UI.</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-700 bg-slate-950 p-6">
            <h2 className="text-2xl font-semibold text-white">Built with</h2>
            <div className="mt-5 space-y-4 text-slate-300">
              <p>React 19</p>
              <p>React Router DOM 7</p>
              <p>Tailwind CSS 4</p>
              <p>Vite for fast development</p>
            </div>
          </div>
        </section>

        <div className="mt-10 rounded-3xl border border-slate-700 bg-slate-900 p-6 text-slate-300">
          <h2 className="text-2xl font-semibold text-white">Design goals</h2>
          <p className="mt-4 leading-7">
            This project focuses on accessibility, responsiveness, and a polished anime streaming dashboard that works well on desktop and mobile. It is a complete starter app for anime fans who want a lightweight catalog experience.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About