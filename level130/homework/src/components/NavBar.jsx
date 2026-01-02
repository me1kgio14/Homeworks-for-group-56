const NavBar = () => {
    return (
        <nav className="flex justify-between items-center w-full h-[75px]">
            <div className="flex ml-5">
                <h3 className="font-extrabold">UNCODE</h3>
            </div>

            <div className="flex ">
                <h4 className="">HOME</h4>
                <h4>PAGES</h4>
                <h4>FEATURES</h4>
                <h4>WORKS</h4>
                <h4>BLOG</h4>
                <h4>SHOP</h4>
            </div>
            
            <div className="flex mr-5">
                 <div className="w-px h-7 bg-gray-400"></div>
                <h4>O</h4>
                <h4>B</h4>
            </div>
        </nav>
    )
}

export default NavBar