const InfoBar=()=>{
    return (
        <div className="bg-[#feab93] h-[298px] w-screen flex justify-around items-center">
            <div className="text-center">
                <h2>GENERAL</h2>
                <p>Basic knowledge, features and options.</p>
            </div>
            <div className="w-px h-full bg-[#fee7a4]"></div>
            <div className="text-center">
                <h2>INSTALLATION</h2>
                <p>Get started with just a few clicks.</p>
            </div>
            <div className="w-px h-full bg-[#fee7a4]"></div>
            <div className="text-center">
                <h2>THEME OPTIONS</h2>
                <p>Customize the look and feel of your application.</p>
            </div>
            <div className="w-px h-full bg-[#fee7a4]"></div>
            <div className="text-center">
                <h2>PAGES AND POSTS</h2>
                <p>Various layouts for your content.</p>
            </div>
        </div>
    )
}
export default InfoBar