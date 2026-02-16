const primaryLinks = ['HOME', 'PAGES', 'FEATURES', 'WORKS', 'BLOG', 'SHOP']

const NavBar = () => {
    return (
        <nav className="sticky top-0 z-50 flex h-20 w-full items-center justify-between bg-slate-950/75 px-6 backdrop-blur-sm">
            <div className="flex items-center gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/20 text-2xl font-black text-rose-400">
                    U
                </span>
                <h1 className="text-xl font-black tracking-[0.2em] text-slate-100">UNCODE</h1>
            </div>

            <div className="hidden gap-6 text-sm font-semibold text-slate-300 md:flex">
                {primaryLinks.map((link) => (
                    <button
                        key={link}
                        className="transition-all duration-200 hover:text-white hover:underline"
                    >
                        {link}
                    </button>
                ))}
            </div>

            <div className="flex items-center gap-4 text-slate-300">
                <div className="hidden h-8 w-px bg-slate-700 md:block" />
                <button className="rounded-full border border-rose-500/60 px-4 py-2 text-sm font-semibold text-rose-300 transition-colors hover:bg-rose-500/20">
                    O
                </button>
                <button className="rounded-full border border-amber-400/60 px-4 py-2 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-400/20">
                    B
                </button>
            </div>
        </nav>
    )
}

export default NavBar