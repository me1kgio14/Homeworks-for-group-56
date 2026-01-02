const MainBar = () => {
    return(
        <main>
            <div className="h-[550px] bg-cover bg-center bg-[url('https://ik.imagekit.io/ikmedia/backlit.jpg')] pl-[55vh] pt-[20vh] " >
                <h1 className="text-white text-2xl" >Basic knowledge, features and options.</h1>
                    <br />
                <input type="text" placeholder="search..." className="w-[80vh] p-3  text-gray-700 border-2 border-gray-950"  />
            </div>
        </main>
    )
}
export default MainBar