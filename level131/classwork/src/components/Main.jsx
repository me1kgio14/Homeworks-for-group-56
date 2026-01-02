const Main = () => {
    const handleClick = () => {

    }
    return (
        <div className="h-screen w-screen flex justify-center items-center bg-[url('https://picsum.photos/1920/1080?random=1')] bg-cover bg-center bg-no-repeat ">
            <div className="text-center">
                <h1 className="text-4xl font-bold my-4">Welcome To Our Website</h1>
                <p className="text-lg ">Discover amazing experience and create lasting memories</p>
                <button className="bg-[#ff4f4b] text-amber-50 px-6 py-1 my-4 rounded-md cursor-pointer">Get Started</button>
            </div>
        </div>
    )
}

export default Main