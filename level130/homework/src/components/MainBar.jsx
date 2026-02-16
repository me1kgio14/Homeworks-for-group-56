const backgroundUrl = "https://ik.imagekit.io/ikmedia/backlit.jpg"

const MainBar = () => {
    return (
        <section className="relative isolate flex min-h-[520px] flex-col justify-center gap-8 overflow-hidden rounded-3xl bg-slate-900/40 p-8 shadow-2xl shadow-rose-900/30 sm:px-12 lg:px-24">
            <div
                className="absolute inset-0 -z-10 bg-cover bg-center"
                style={{ backgroundImage: `url(${backgroundUrl})` }}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/95" />

            <p className="text-sm uppercase tracking-[0.4em] text-rose-200/80">Documentation</p>
            <h1 className="max-w-2xl text-4xl font-black leading-tight text-white sm:text-5xl">
                Basic knowledge, features and options.
            </h1>
            <p className="max-w-xl text-lg text-slate-200/90">
                Explore our curated resources to get up to speed quickly. Use the search below to dive into tutorials, components, and best practices tailored to your build.
            </p>

            <div className="flex w-full flex-col gap-4 sm:flex-row">
                <label className="flex-1">
                    <span className="sr-only">Search documentation</span>
                    <input
                        type="text"
                        placeholder="Search topics, tutorials, components..."
                        className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-lg text-white backdrop-blur placeholder:text-slate-300 focus:border-rose-300 focus:outline-none"
                    />
                </label>
                <button className="rounded-2xl border border-rose-500/70 px-8 py-4 text-lg font-semibold text-white transition hover:bg-rose-500/20">
                    Search
                </button>
            </div>
        </section>
    )
}

export default MainBar