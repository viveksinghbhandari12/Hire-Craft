import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';

const HeroScene3D = lazy(() => import('../components/HeroScene3D.jsx'));

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-hero-gradient">
      <div className="pt-28 pb-16 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <motion.p
                custom={0}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="text-accent-glow text-sm font-medium tracking-wide uppercase mb-4"
              >
                Free forever · No subscriptions
              </motion.p>
              <motion.h1
                custom={1}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight"
              >
                Build Your Resume with{' '}
                <span className="bg-gradient-to-r from-indigo-300 via-white to-cyan-300 bg-clip-text text-transparent">
                  AI
                </span>
              </motion.h1>
              <motion.p
                custom={2}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="mt-5 text-lg text-slate-400 max-w-xl leading-relaxed"
              >
                Turn your experience into a tailored resume and cover letter in seconds. Paste the job
                description, add your story, and export a polished PDF—no paywall, no clutter.
              </motion.p>
              <motion.div
                custom={3}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  to={isAuthenticated ? '/dashboard' : '/signup'}
                  className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-accent-glow transition-colors"
                >
                  Generate Resume
                </Link>
                <Link
                  to={isAuthenticated ? '/dashboard' : '/login'}
                  className="inline-flex items-center justify-center rounded-xl glass px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Try Now
                </Link>
              </motion.div>
              <motion.ul
                custom={4}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-500"
              >
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  JWT-secured accounts
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  OpenAI or offline demo mode
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  PDF export
                </li>
              </motion.ul>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong p-4 sm:p-5"
            >
              <Suspense
                fallback={
                  <div className="w-full h-[280px] sm:h-[360px] md:h-[420px] rounded-2xl bg-white/5 animate-pulse flex items-center justify-center text-slate-500 text-sm">
                    Loading 3D scene…
                  </div>
                }
              >
                <HeroScene3D />
              </Suspense>
              <p className="mt-4 text-center text-xs text-slate-500">
                Drag to orbit · Scroll to zoom · Auto-rotate
              </p>
            </motion.div>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="mt-24 grid sm:grid-cols-3 gap-6"
          >
            {[
              {
                title: 'Tailored output',
                body: 'We weave your skills and the job description into coherent, employer-ready copy.',
              },
              {
                title: 'Your data',
                body: 'Accounts and generated documents live in your MySQL database under your user id.',
              },
              {
                title: 'Portfolio-ready',
                body: 'Dark glass UI, motion, and Three.js—built to showcase modern full-stack craft.',
              },
            ].map((card) => (
              <div key={card.title} className="glass p-6">
                <h3 className="font-display font-semibold text-white text-lg">{card.title}</h3>
                <p className="mt-2 text-slate-400 text-sm leading-relaxed">{card.body}</p>
              </div>
            ))}
          </motion.section>
        </div>
      </div>
    </div>
  );
}
