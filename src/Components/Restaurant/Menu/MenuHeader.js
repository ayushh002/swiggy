import { Link } from "react-router"

export default function MenuHeader({data}){
    return(
        <div className="mt-25 mb-10 w-[60%] mx-auto">
                <nav>
                    <Link  to="/"><span className="hover:text-black text-gray-700 font-semibold text-[12px]" >Home</span> / </Link>
                    <Link to="https://www.swiggy.com/city/delhi"><span className="hover:text-black text-gray-700 text-[12px] font-semibold">Delhi</span> / </Link>
                    <span className="text-[12px]  font-semibold">{data[2]?.card?.card?.info?.name}</span>
                </nav>
                <section>
                    <h1 className=" font-bold ml-4 my-8 text-3xl">{data[2]?.card?.card?.info?.name}</h1>
                    <div className="rounded-3xl p-4 bg-white border-20 border-gray-300 border-t-gray-200">
                        <div className="flex rounded-2xl flex-col gap-4">
                            <div className="flex gap-1 items-center">
                                <img className="rounded-full w-[18px] h-[18px] inline" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR9myeCEIVlfuzQ5_aLQOTp3zRBP3w5UWLjSuq4jgKbFHJEso&s"/>
                                <p className="font-bold">{data[2]?.card?.card?.info?.avgRating} ({data[2]?.card?.card?.info?.totalRatingsString}) . {data[2]?.card?.card?.info?.costForTwoMessage}</p>    
                            </div>
                            <p className=" flex gap-1 text-orange-500 font-bold text-sm underline">   
                                <span>{data[2]?.card?.card?.info?.cuisines[0]}</span> 
                                <span>{data[2]?.card?.card?.info?.cuisines[1]}</span> 
                                <span>{data[2]?.card?.card?.info?.cuisines[2]}</span> 
                                <span>{data[2]?.card?.card?.info?.cuisines[3]}</span>
                            </p>
                            <div className="text-sm ml-2 text-bold flex flex-col gap-2">
                                <p className="flex gap-2 items-center">
                                    <span className="font-bold">Outlet</span>
                                    <span className="ml-2 text-gray-400">{data[2]?.card?.card?.info?.locality}</span>
                                    <i className="text-orange-500 text-sm fa-solid fa-caret-down"></i>
                                </p>
                                <p className="font-bold">{data[2]?.card?.card?.info?.sla?.slaString}</p>
                            </div>
                        </div>

                    </div>
                   
                </section>

            </div>
    )
}