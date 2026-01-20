import restaurantsCards from "../../Utils/RestaurantApi"
import { Link } from "react-router" 

export default function RestChains(){

    return(
        <div className="mt-10 w-[80%] mx-auto">
            <h2 className=" text-[22px] font-bold">Top restaurant chains in Delhi</h2>
            <div className="font-[Segio UI] mt-5 flex gap-8 overflow-x-scroll scroll-smooth " style={{ scrollbarWidth: "none" }}>
                {restaurantsCards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants.map(rest=>{
                    return(
                        <Link key={rest?.info?.id} to={"/city/delhi/"+rest?.info?.id} className="flex-shrink-0">
                            <div className="overflow-hidden w-65  rounded-xl hover:scale-95 transition-all duration-200">
                                <div className="relative shadow-md rounded-xl overflow-hidden">
                                    <img className="w-full h-45 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+rest?.info?.cloudinaryImageId}/>
                                    <p className="w-[80%] z-10 absolute font-bold text-xl text-white bottom-2 left-2">{rest?.info?.aggregatedDiscountInfoV3?.header} {rest?.info?.aggregatedDiscountInfoV3?.subHeader}</p>
                                    <div className="absolute bottom-0 left-0 right-0 h-15 bg-gradient-to-t from-black to-transparent"></div>
                                </div>
                                <div>
                                    <div className="flex flex-col text-sm mx-3 mt-2 text-gray-800">
                                        <p className="font-bold text-lg">{rest?.info?.name}</p>
                                        <p className=" text-lg font-semibold flex items-center gap-1">
                                            <img className="rounded-full w-[18px] h-[18px] inline" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR9myeCEIVlfuzQ5_aLQOTp3zRBP3w5UWLjSuq4jgKbFHJEso&s"/>
                                            {rest?.info?.avgRating} 
                                            <span className="text-base font-bold text-gray-800">. {rest?.info?.sla.slaString}</span>
                                        </p>  
                                        <p className="flex gap-1 text-base">
                                            <span>{rest?.info?.cuisines[0]}</span>
                                            <span>{rest?.info?.cuisines[1]}</span>
                                            <span>{rest?.info?.cuisines[2]}</span>
                                            <span>{rest?.info?.cuisines[3]}</span>
                                        </p>
                                        <p>{rest?.info?.areaName}</p>
                                    </div>
                                    
                                </div>
                            </div>
                        </Link>
                )
                })}
                
            </div>
            <div className="mt-20 h-[1px] bg-gray-300"></div>
        </div>
    )
}