const NavBar = () => {
    return(
        <nav className="flex h-[7vh] w-screen bg-black/40 justify-between items-center text-white px-10 ">
            <div className="flex">
                <p>Logo</p>
            </div>
            <div className="flex gap-5">
                <p>Home</p>
                <p>About</p>
                <p>Services</p>
                <p>Contact</p>
            </div>
        </nav>
    )
}

export default NavBar