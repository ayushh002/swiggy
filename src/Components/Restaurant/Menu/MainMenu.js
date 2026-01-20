import { useState } from "react";
import MenuCard from "./MenuCard";
import EachMenu from "./EachMenu";

export default function MainMenu({data, selected}){

        // we are making the UI for each dish item so setting the data from top to there
        const tempData = data?.[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
        // Filtering the data on the basis of title attributes where actual menu items are present
        const filterData = tempData?.filter(items=>{
            return('title' in items?.card?.card && (items?.card?.card?.itemCards?.length || items?.card?.card?.categories?.length) );
        });
        // actual data like all the menus are present inside filterData?.card?.card?.itemsCards array
        // and the title attribute is a sibliing of itemCards
        
        return(
            <div className="w-[60%] mx-auto">
                {filterData?.map(data=><EachMenu selected={selected} key={data?.card?.card?.title} data={data?.card?.card}/>)}
            </div>
        )
}