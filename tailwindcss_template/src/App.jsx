// src/App.jsx
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Sun, Moon, Rabbit, Monitor, PencilRuler, Donut, Banana, Hamburger, Bird } from 'lucide-react';

export default function App() {
  // --- Theme state (safe init) ---
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
      // fallback to system preference
      if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
    } catch (e) {
      /* ignore */
    }
    return 'light';
  });

  // --- apply theme to <html> and persist ---
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      /* ignore */
    }
  }, [theme]);

  // --- init AOS ---
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  // --- optional: follow system changes if user hasn't saved a preference ---
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      try {
        const saved = localStorage.getItem('theme');
        if (!saved) setTheme(e.matches ? 'dark' : 'light');
      } catch (err) {
        /* ignore */
      }
    };
    // addEventListener is preferred, fallback to addListener for older browsers
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else mq.addListener(handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', handler);
      else mq.removeListener(handler);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors">
      {/* NAVBAR */}
      <header className="w-full py-4 shadow-sm bg-white dark:bg-gray-800">
        <nav className="container mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">MyBrand</h1>
          </div>

          <ul className="flex items-center gap-6 text-sm font-medium">
            <li>
              <a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                Features
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-300">
                About
              </a>
            </li>

            {/* Theme toggle button */}
            <li>
              <button
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label="Toggle dark mode"
                aria-pressed={theme === 'dark'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center"
              >
                {/* show icon for current mode (sun = light, moon = dark) */}
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </li>

            <li>
              <a
                href="#contact"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition dark:bg-indigo-500 dark:hover:bg-indigo-600"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        className="container mx-auto px-4 py-24 h-screen text-center items-center justify-center flex flex-col"
        data-aos="zoom-in"
        data-aos-delay="150"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Build Something <span className="text-indigo-600 dark:text-indigo-400">Amazing</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
          A simple and elegant landing page template built with React and Tailwind.
          Customize it to fit any product, app, or service.
        </p>

        <button
          className="px-8 py-3 bg-indigo-600 text-white rounded-lg text-lg hover:bg-indigo-700 transition dark:bg-indigo-500 dark:hover:bg-indigo-600"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Get Started
        </button>
      </section>


      {/* ABOUT */}
      <section id="about" className="container mx-auto px-4 pb-30"  data-aos="fade-up" data-aos-delay="100">
        <h2 className="text-4xl font-bold text-center mb-8">About Us</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto text-center leading-relaxed">
          This template helps you quickly spin up a beautiful landing page using TailwindCSS
          and React. Modify the sections, add components, or integrate APIs — the structure
          is built to scale with your ideas.
        </p>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20" data-aos="fade-up" data-aos-delay="100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Features</h2>

          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-10">
            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Rabbit className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Fast</h3>
              <p className="text-gray-600 dark:text-gray-300">Lightning-fast load times and optimized performance.</p>
            </div>

            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Monitor className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Responsive</h3>
              <p className="text-gray-600 dark:text-gray-300">Fully responsive layout on all screen sizes.</p>
            </div>

            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <PencilRuler className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Customizable</h3>
              <p className="text-gray-600 dark:text-gray-300">Easily edit and reuse any component in your projects.</p>
            </div>

            {/* duplicate cards (kept for layout) */}
            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Rabbit className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Fast</h3>
              <p className="text-gray-600 dark:text-gray-300">Lightning-fast load times and optimized performance.</p>
            </div>

            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Monitor className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Responsive</h3>
              <p className="text-gray-600 dark:text-gray-300">Fully responsive layout on all screen sizes.</p>
            </div>

            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <PencilRuler className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Customizable</h3>
              <p className="text-gray-600 dark:text-gray-300">Easily edit and reuse any component in your projects.</p>
            </div>
          </div>
        </div>
      </section>


      {/* FEATURES */}
      <section id="features" className="py-20" data-aos="fade-up" data-aos-delay="100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">SNACKS</h2>

          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-10">
            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Donut className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={90} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Donut</h3>
              <p className="text-gray-600 dark:text-gray-300">Tasty Yummy Snack.</p>
            </div>

            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Banana className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={90} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Banana</h3>
              <p className="text-gray-600 dark:text-gray-300">My Favorite Fruit.</p>
            </div>

            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Hamburger className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={90} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Burger</h3>
              <p className="text-gray-600 dark:text-gray-300">Fast Food, Tasty Meal.</p>
            </div>

            {/* duplicate cards (kept for layout) */}
            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Bird className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Fast</h3>
              <p className="text-gray-600 dark:text-gray-300">Lightning-fast load times and optimized performance.</p>
            </div>

            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <Monitor className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Responsive</h3>
              <p className="text-gray-600 dark:text-gray-300">Fully responsive layout on all screen sizes.</p>
            </div>

            <div
              className="p-6 bg-gray-300 dark:bg-gray-700 rounded-xl shadow-sm text-center py-10 hover:bg-sky-300 dark:hover:bg-sky-600 transition"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <button className="p-2 rounded">
                <PencilRuler className="text-indigo-600 dark:text-indigo-300" strokeWidth={1} size={60} />
              </button>
              <h3 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-indigo-300">Customizable</h3>
              <p className="text-gray-600 dark:text-gray-300">Easily edit and reuse any component in your projects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 dark:bg-gray-800 dark:text-gray-300 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} MyBrand. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
