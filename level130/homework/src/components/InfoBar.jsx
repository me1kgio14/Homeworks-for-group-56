const infoItems = [
    {
        title: 'GENERAL',
        description: 'Basic knowledge, features and options.'
    },
    {
        title: 'INSTALLATION',
        description: 'Get started with just a few clicks.'
    },
    {
        title: 'THEME OPTIONS',
        description: 'Customize the look and feel of your application.'
    },
    {
        title: 'PAGES AND POSTS',
        description: 'Various layouts for your content.'
    }
]

const InfoBar = () => {
    return (
        <section className="mt-16 rounded-3xl bg-gradient-to-r from-rose-500 via-amber-400 to-amber-200 p-[1px] shadow-xl shadow-rose-900/30">
            <div className="flex flex-col gap-6 rounded-3xl bg-slate-950/80 p-8 backdrop-blur sm:flex-row sm:gap-0">
                {infoItems.map((item, index) => (
                    <div
                        key={item.title}
                        className="flex-1 px-3 text-center text-slate-50"
                    >
                        <p className="text-xs font-bold uppercase tracking-[0.4em] text-rose-200/70">
                            {String(index + 1).padStart(2, '0')}
                        </p>
                        <h2 className="mt-2 text-lg font-black tracking-wide">
                            {item.title}
                        </h2>
                        <p className="mt-2 text-sm text-slate-200/80">
                            {item.description}
                        </p>
                        {index < infoItems.length - 1 && (
                            <div className="mt-6 hidden h-16 w-px bg-white/10 sm:mx-auto sm:block" />
                        )}
                    </div>
                ))}
            </div>
        </section>
    )
}
export default InfoBar