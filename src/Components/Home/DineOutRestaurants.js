import dineoutRestaurants from "../../Utils/DineOut"
import EachDineOutRest from "./EachDineOutRest"

export default function DineOutRestaurants(){

    return(
        <>
        <div className="mt-30 w-[85%] mx-auto">
        <p className="font-bold text-2xl mb-8 ">Discover best restaurants on Dineout</p>
        <div className="overflow-x-scroll py-4 scroll-smooth flex gap-4" style={{ scrollbarWidth: "none" }}>
            {dineoutRestaurants.map(rest=><EachDineOutRest key={rest?.info?.id} rest={rest}/>)}
        </div>
        </div>
        {/* Footer Image */}
        <div className="h-75 mt-20">
            <img className="h-60 w-full" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png"/>
        </div>
        </>
    )
}