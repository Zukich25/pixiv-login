import Image from "next/image";

export default function Home() {
  return (
    <div
      className="relative min-h-screen bg-slate-950 text-slate-900"
      style={{
        backgroundImage: "url('/bg.jpg')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="absolute inset-0 bg-black/10" />

      <header className="absolute left-3 top-3 z-20 sm:left-4 sm:top-3">
        <div className="flex w-[330px] max-w-[calc(100vw-24px)] items-center gap-2 sm:w-[340px]">
          <p className="text-[36px] font-black leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
            pixiv
          </p>
          <label className="flex min-w-0 flex-1 items-center rounded-sm border border-black/10 bg-white px-2 py-1">
            <span className="mr-1.5 text-[10px] text-slate-400">Q</span>
            <input
              type="text"
              placeholder="Search pixiv"
              className="w-full bg-transparent text-[11px] text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        </div>
      </header>

      <main className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <section className="card-enter w-full max-w-[390px] rounded-2xl bg-white/95 px-6 py-7 text-center shadow-2xl backdrop-blur-[1px] sm:px-8 sm:py-8">
          <div className="mb-5">
            <h1 className="text-[52px] font-black leading-none tracking-tight text-sky-500 sm:text-[56px]">
              pixiv
            </h1>
            <p className="mt-1 text-[10px] font-semibold text-sky-400 sm:text-[11px]">
              your creative journey awaits
            </p>
          </div>

          <p className="mb-4 text-[15px] font-semibold text-slate-800 sm:text-[17px]">
            Log in with your pixiv account
          </p>

          <div className="space-y-3">
            <button
              type="button"
              className="w-full rounded-full bg-sky-500 py-2 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-sky-600"
            >
              Create an account
            </button>
            <button
              type="button"
              className="w-full rounded-full bg-slate-100 py-2 text-sm font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-200"
            >
              Login
            </button>
          </div>

          <div className="my-7 text-xs text-slate-500 sm:text-sm">
            Log in with an existing account
          </div>

          <div className="flex items-center justify-center gap-4 text-sm text-slate-600">
            <button
              type="button"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-base font-black text-black ring-1 ring-slate-200 transition hover:-translate-y-0.5"
              aria-label="Login with Apple"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-black" aria-hidden="true">
                <path d="M16.6 12.6c0-2 1.6-3 1.7-3.1-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.2.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.8-3.5 2-1.5 2.6-.4 6.5 1.1 8.7.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.1-2.5 1.1-2.5-.1 0-2.4-.9-2.4-3.6ZM14.4 6.6c.6-.8 1-1.9.9-3-.9 0-2 .6-2.6 1.3-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.6-1.2Z" />
              </svg>
            </button>
            <button
              type="button"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-sky-600 ring-1 ring-slate-200 transition hover:-translate-y-0.5"
              aria-label="Login with Google"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9a6 6 0 1 1 0-12c2.2 0 3.6.9 4.4 1.7l3-2.9C17.5 3 15 2 12 2a10 10 0 1 0 0 20c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.3-.2-2H12Z"
                />
              </svg>
            </button>
            <button
              type="button"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-slate-700 ring-1 ring-slate-200 transition hover:-translate-y-0.5"
              aria-label="Login with X"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-slate-800" aria-hidden="true">
                <path d="M18.9 3h2.9l-6.4 7.3L23 21h-6l-4.7-6.2L6.8 21H3.9l6.9-7.8L1 3h6.1l4.2 5.6L18.9 3Zm-1 16.3h1.6L6.2 4.6H4.5L17.9 19.3Z" />
              </svg>
            </button>
            <button
              type="button"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-blue-600 ring-1 ring-slate-200 transition hover:-translate-y-0.5"
              aria-label="Login with Facebook"
            >
              <span className="text-[14px] font-semibold leading-none">f</span>
            </button>
          </div>

          <p className="mx-auto mt-8 max-w-[290px] text-[10px] leading-4 text-slate-400">
            This site is protected by reCAPTCHA Enterprise and the Google Privacy
            Policy and Terms of Service apply.
          </p>
        </section>
      </main>

      <aside className="absolute bottom-4 right-4 z-20 rounded-xl border border-white/25 bg-black/45 px-3 py-2 text-white shadow-lg backdrop-blur-sm sm:px-4 sm:py-3">
        <div className="flex items-center gap-3">
          <Image
            src="/profile.jpg"
            alt="Artist profile"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-white/70 sm:h-11 sm:w-11"
          />
          <div className="leading-tight">
            <p className="text-[11px] font-semibold sm:text-xs">Artist Showcase</p>
            <p className="text-[10px] text-white/80 sm:text-[11px]">Original creator</p>
          </div>
        </div>
      </aside>

    </div>
  );
}
