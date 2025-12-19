import {
  Globe,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Shirt,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050507] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(113,86,255,0.25),_transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_rgba(255,227,94,0.22),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-[-20%] rotate-[12deg] bg-[conic-gradient(from_140deg_at_50%_50%,rgba(255,255,255,0.12),rgba(255,255,255,0)_65%)] mix-blend-screen opacity-60 blur-3xl" />

      <main className="relative mx-auto flex w-full max-w-5xl flex-col items-stretch gap-12 px-6 py-16 md:px-12 lg:px-16">
        <div className="flex flex-col gap-6 text-sm uppercase tracking-[0.4em] text-zinc-300 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 text-xs md:text-sm">
            <Sparkles className="h-4 w-4 text-amber-300" />
            Crafted for the city set
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm">
            <Shirt className="h-4 w-4 text-violet-200" />
            Limited capsule · SS25 preview
          </div>
        </div>

        <section className="relative grid gap-10 overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:p-14">
          <div className="absolute inset-x-6 top-6 -z-10 h-48 rounded-[30px] bg-gradient-to-r from-white/15 via-transparent to-white/10 blur-2xl" />
          <div className="absolute inset-y-0 left-1/2 hidden w-px bg-white/10 lg:block" aria-hidden />

          <div className="relative flex flex-col gap-8">
            <div className="flex items-center gap-4 text-xs font-semibold uppercase text-amber-200">
              <span className="h-px w-8 bg-amber-200/60" />
              Urban Streetwear House
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                URBAN{" "}
                <span className="bg-gradient-to-r from-amber-200 via-white to-violet-200 bg-clip-text text-transparent">
                  Thredz
                </span>
              </h1>
              <p className="max-w-xl text-base text-zinc-200 md:text-lg">
                Tailored silhouettes for the rhythm of the modern metropolis.
                From premium denim to statement outerwear, URBAN Thredz curates
                effortless looks that move with you from day to midnight.
              </p>
            </div>

            <div className="grid gap-6 text-sm text-zinc-200 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Signature Capsule
                </p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Midnight Layers
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Matte blacks, iridescent trims, engineered comfort.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Flagship Studio
                </p>
                <p className="mt-2 text-lg font-semibold text-white">
                  417 Mercer Ave
                </p>
                <p className="mt-1 text-xs text-zinc-400">SoHo · New York</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Drop Frequency
                </p>
                <p className="mt-2 text-lg font-semibold text-white">Bi-weekly</p>
                <p className="mt-1 text-xs text-zinc-400">
                  Join the rotation for instant access.
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col gap-8 rounded-[28px] border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-white/0 p-8 text-sm text-zinc-100">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                Contact & Collabs
              </p>
              <p className="text-lg font-semibold text-white">
                Let&apos;s build the next drop
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="tel:+16465550123"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition hover:border-white/20 hover:bg-white/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-amber-200">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Call
                  </span>
                  <span className="text-sm font-semibold text-white">
                    +1 (646) 555-0123
                  </span>
                </div>
              </a>

              <a
                href="mailto:hello@urbanthredz.com"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition hover:border-white/20 hover:bg-white/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-violet-200">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Email
                  </span>
                  <span className="text-sm font-semibold text-white">
                    hello@urbanthredz.com
                  </span>
                </div>
              </a>

              <a
                href="https://urbanthredz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition hover:border-white/20 hover:bg-white/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-amber-200">
                  <Globe className="h-4 w-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Web
                  </span>
                  <span className="text-sm font-semibold text-white">
                    urbanthredz.com
                  </span>
                </div>
              </a>

              <a
                href="https://instagram.com/urbanthredz"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition hover:border-white/20 hover:bg-white/10"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-violet-200">
                  <Instagram className="h-4 w-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Instagram
                  </span>
                  <span className="text-sm font-semibold text-white">
                    @urbanthredz
                  </span>
                </div>
              </a>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-white/20 p-6 text-xs text-zinc-300">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-amber-200">
                <MapPin className="h-4 w-4" />
                Studio Hours
              </div>
              <p>Weekdays · 11:00 – 20:00</p>
              <p>Saturdays · 12:00 – 18:00</p>
              <p className="text-zinc-500">Private fittings by appointment.</p>
            </div>

            <a
              href="https://urbanthredz.com/lookbook"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-300 via-amber-200 to-violet-200 px-8 py-3 text-sm font-semibold text-black transition hover:brightness-105"
            >
              View Lookbook
            </a>
          </div>
        </section>

        <footer className="flex flex-col gap-3 text-xs text-zinc-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} URBAN Thredz. All rights reserved.</p>
          <p className="font-medium text-zinc-300">
            Crafted for collaborators, stylists, and retail partners.
          </p>
        </footer>
      </main>
    </div>
  );
}
