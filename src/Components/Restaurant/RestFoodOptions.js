import restaurantsCards from "../../Utils/RestaurantApi"
 
export default function RestFoodOptions(){

    return(
        <div className="mt-30 w-[80%] mx-auto">
            <h2 className=" text-[22px] font-bold">What's on your mind?</h2>
            <div className="font-[Segio UI] flex gap-8 overflow-x-scroll scroll-smooth " style={{ scrollbarWidth: "none" }}>
                {restaurantsCards[0]?.card?.card?.imageGridCards?.info.map(card=>{
                    return(
                        <div key={card?.id} className="w-36 h-45 flex-shrink-0">
                            <a href={card?.action?.link}>
                                <img className=" w-full h-full object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+card?.imageId}/>
                            </a>
                        </div>
                    )
                })}
                
            </div>
            <div className="mt-20 h-[1px] bg-gray-300"></div>
        </div>
    )
}