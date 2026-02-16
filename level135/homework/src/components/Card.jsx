const MainCard =()=>{
    
    return(
        <main>
            <div className="flex w-[1000px] h-[600px] mx-auto mt-20 rounded-lg shadow-lg">
                <div className="flex flex-col flex-start  p-6 rounded-l-lg gap-8 bg-amber-600 text-white pl-[60px]">
                    <img src="/icon-sedans.svg" alt="" className="w-16 h-10" />
                    <h1 className="font-bold text-[30px]">
                        SEDANS
                    </h1>
                    <p>
                        Choose a sedan for its affordability and excellent fuel economy. 
                        Ideal for cruising in the city or on your next road trip
                    </p>
                    <button className="mt-auto  w-32 h-10 rounded-full bg-white text-amber-600">
                        Learn More
                    </button>
                </div>
                <div className="flex flex-col flex-start p-6  gap-8 bg-teal-800 text-white  pl-[60px]"> 
                    <img src="/icon-suvs.svg" alt="" className="w-16 h-10" />
                    <h1 className="font-bold text-[30px]">
                        SUVS
                    </h1>
                    <p>
                        Take an SUV for its spacious interior, power, and
                        versatility. Perfect for your next family vacation and off-road adventures.
                    </p>
                    <button className="mt-auto  w-32 h-10 rounded-full bg-white text-teal-800">
                        Learn More
                    </button>                    
                </div>
                <div className="flex flex-col flex-start  p-6 rounded-r-lg gap-8 bg-teal-900 text-white  pl-[60px]">
                    <img src="/icon-luxury.svg" alt="" className="w-16 h-10" />
                    <h1 className="font-bold text-[30px]">
                        LUXURY
                    </h1>
                    <p>
                        Cruise in the best car brands without the bloated prices.
                        Enjoy the enhanced comfort of a luxury rental and arrive in style.
                    </p>
                    <button className="mt-auto  w-32 h-10 rounded-full bg-white text-teal-900">
                        Learn More
                    </button>
                </div>
            </div>
        </main>
    )
}

export default MainCard;