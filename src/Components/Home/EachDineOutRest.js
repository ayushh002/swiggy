export default function EachDineOutRest({ rest }) {
    return (
        <div className="w-80 bg-white mx-1 overflow-hidden rounded-xl flex-none" style={{ boxShadow: '0 0 6px rgba(0,0,0,0.15)' }}>
           
            <div className="relative shadow-md">
                <img className="w-full h-50 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/" + rest?.info?.mediaFiles[0]?.url} />
                <p className="w-[80%] z-10 absolute font-bold text-xl text-white bottom-2 left-2">{rest?.info?.name}</p>
                <p className="z-10 absolute font-bold text-md text-white bottom-2 right-2">
                    <img className="rounded-full absolute right-7 bottom-1 w-[14px] h-[14px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR9myeCEIVlfuzQ5_aLQOTp3zRBP3w5UWLjSuq4jgKbFHJEso&s" />
                    {rest?.info?.rating?.value}
                </p>
                <div className="absolute bottom-0 left-0 right-0 h-15 bg-gradient-to-t from-black to-transparent"></div>
            </div>

            <div>
                <div className="flex justify-between text-sm mx-3 mt-2 text-gray-600 font-medium">
                    <p>{rest?.info?.cuisines[0]} . {rest?.info?.cuisines[1]}</p>
                    <p>{rest?.info?.costForTwo}</p>
                </div>
                <div className="flex justify-between text-sm mx-3 mt-1 text-gray-600 font-medium">
                    <p>{rest?.info?.locationInfo?.landmarkName}, {rest?.info?.locality}, {rest?.info?.locationInfo?.city?.name}</p>
                    <p>{rest?.info?.locationInfo?.distanceString}</p>
                </div>
                <div className="text-gray-600 mt-3 ml-3 text-xs font-medium space-x-2">

                    <span className="inline-block bg-gray-200 px-3 py-1 rounded-full w-fit">
                        <i className="fa-solid fa-list-check mr-2"></i>
                        {rest?.info?.vendorOffer?.offerHighlights[0]?.logoCtx?.text}
                    </span>

                    {rest?.info?.vendorOffer?.offerHighlights[1]?.logoCtx?.text && (
                        <span className="inline-block bg-gray-200 px-3 py-1 rounded-full w-fit">
                            <i className="fa-solid fa-bread-slice mr-2"></i>
                            {rest?.info?.vendorOffer?.offerHighlights[1]?.logoCtx?.text}
                        </span>
                    )}
                </div>

                <div className="bg-[#17B169] text-white rounded-lg px-2 w-[90%] mx-auto mt-3 py-2 flex justify-between items-center text-sm font-semibold">
                    <p><i className="font-xs fa-solid fa-percent mr-2"></i> {rest?.info?.offerInfoV3?.vendorOffer?.title} {rest?.info?.offerInfoV3?.vendorOffer?.subtitle} </p>
                    <p>{rest?.info?.offerInfoV3?.vendorOffer?.subtext}</p>
                </div>
                <div className="bg-green-200 w-[90%] mx-auto my-3 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                    <p>{rest?.info?.customerOffer?.infos[0]?.description}</p>
                </div>
            </div>

        </div>
    )
}