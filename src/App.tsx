import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { WebcamTester } from '@/components/webcam/WebcamTester';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { faqs, features, roadmap } from '@/data/content';
export default function App() {
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f8fafc,#eef4ff_35%,#fff)] text-slate-950 antialiased dark:bg-[linear-gradient(180deg,#020617,#071122_45%,#020617)] dark:text-white">
      <Header dark={dark} setDark={setDark} />
      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300">
              <Lock className="h-4 w-4" />
              100% browser-only webcam testing
            </span>
            <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-7xl">
              Test your webcam in seconds.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              WebcamTest is a fast, private, accessible camera diagnostics tool for previewing
              video, checking permissions, measuring resolution and frame rate, and capturing local
              screenshots.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#test">
                  Start webcam test
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#privacy">Read privacy promise</a>
              </Button>
            </div>
          </motion.div>
          <Card className="relative overflow-hidden">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-500/25 blur-3xl" />
            <div className="space-y-4">
              <div className="aspect-video rounded-3xl bg-slate-950 p-4 shadow-2xl">
                <div className="h-full rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_30%,#1d4ed8,transparent_40%),linear-gradient(135deg,#0f172a,#020617)]" />
              </div>
              {['No uploads', 'Instant diagnostics', 'Works on mobile'].map((x) => (
                <div
                  key={x}
                  className="flex items-center gap-3 rounded-2xl bg-slate-100 p-3 dark:bg-slate-900"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span className="font-semibold">{x}</span>
                </div>
              ))}
            </div>
          </Card>
        </section>
        <WebcamTester />
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card key={f.title}>
                <f.icon className="h-6 w-6 text-blue-600" />
                <h2 className="mt-4 text-xl font-bold">{f.title}</h2>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{f.description}</p>
              </Card>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6" id="privacy">
          <h2 className="text-3xl font-black">How it works</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              'Grant camera permission',
              'Preview and switch devices',
              'Copy diagnostics or save a screenshot',
            ].map((s, i) => (
              <li key={s} className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                <span className="text-sm font-black text-blue-600">0{i + 1}</span>
                <p className="mt-2 font-semibold">{s}</p>
              </li>
            ))}
          </ol>
          <Card className="mt-6">
            <p>
              <strong>Privacy notice:</strong> all video processing happens locally in your browser
              using secure Web APIs. WebcamTest does not upload camera frames or screenshots to any
              server.
            </p>
          </Card>
        </section>
        <section id="faq" className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-black">FAQ</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q, a]) => (
              <details
                key={q}
                className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"
              >
                <summary className="cursor-pointer font-bold">{q}</summary>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-black">Loved by remote teams</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              'Cleanest webcam tester we have used.',
              'The privacy messaging is exactly what users need.',
              'Fast enough to bookmark for support calls.',
            ].map((t, i) => (
              <Card key={t}>
                <p className="text-lg font-semibold">“{t}”</p>
                <p className="mt-4 text-sm text-slate-500">Beta user {i + 1}</p>
              </Card>
            ))}
          </div>
          <h2 className="mt-16 text-3xl font-black">Future tools</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {roadmap.map((r) => (
              <span
                key={r}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold dark:bg-slate-900"
              >
                {r}
              </span>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 text-sm text-slate-500 sm:flex-row sm:px-6">
          <p>© 2026 WebcamTest. Private webcam diagnostics.</p>
          <p>Built for speed, accessibility, and trust.</p>
        </div>
      </footer>
    </div>
  );
}
