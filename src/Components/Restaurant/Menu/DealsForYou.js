export default function DealsForYou({offers}){
    return(
        <div className="w-[60%] mx-auto">
            <h2 className="font-bold text-xl m-4">Deals For You</h2>
            <div className="ml-4 overflow-x-scroll flex gap-8" style={{scrollbarWidth:"none"}}>
                {offers?.map(offer=>{
                    return(
                        <div key={offer?.info?.offerIds} className=" flex-shrink-0 w-80 flex gap-2 items-center border border-gray-400 rounded-2xl p-3">
                            <img className="w-[50px] h-[50px]" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+offer?.info?.offerLogo}/>
                            <div className="flex flex-col gap-1">
                                <p className="font-bold text-md">{offer?.info?.header}</p>
                                <p className="font-bold text-gray-500 text-sm">{offer?.info?.description}</p>
                            </div>
                        </div>
                    )
                })}
            </div>     
        </div>
    )
}