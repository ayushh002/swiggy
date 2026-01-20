import { useState } from "react";
import MenuCard from "./MenuCard"


export default function EachMenu({data, selected}){
    // Making seperate state variable for every other food title to make it closable
    const [isOpen, setIsOpen] = useState(true);
    

    // Calling Menu Card itself for categories option since it contains itemcards in the same hierarchy
    if('categories' in data){
        return(
            <div className="w-full ml-2">
                <h3 className="font-bold text-lg">{data?.title}</h3>
                <div className="mt-2 w-[99%]">
                {data?.categories?.map((card)=><EachMenu key={card?.title} data={card} selected={selected}/>)}
                </div>
                
            </div>
        )
    }

    let vegItems = null;
    let nonVegItems = null;

    if (selected === 'veg') {
    vegItems = data?.itemCards?.filter((card) => 'isVeg' in card?.card?.info);
    } else if (selected === 'non-veg') {
    nonVegItems = data?.itemCards?.filter((card) => !('isVeg' in card?.card?.info));
    }

    // If any food option (like recommended) is closed
    if(!isOpen){

        if (selected === 'veg') {
            if (!vegItems?.length) return null;
            return(
                <div>
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg">
                            {data?.title}
                            ({vegItems?.length})
                        </h3>
                        <button className="mr-10" onClick={()=>setIsOpen(!isOpen)}>
                            <i className="fa-solid fa-angle-down"></i>
                        </button>
                    </div>
                    <div className="h-4 bg-gray-200 my-2"></div>
                </div>
            )
        }

        else if (selected === 'non-veg') {
            if (!nonVegItems?.length) return null;
            return(
                <div>
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg">
                            {data?.title}
                            ({nonVegItems?.length})
                        </h3>
                        <button className="mr-10" onClick={()=>setIsOpen(!isOpen)}>
                            <i className="fa-solid fa-angle-down"></i>
                        </button>
                    </div>
                    <div className="h-4 bg-gray-200 my-2"></div>
                </div>
            )
        }
        
        else{
            if (!data?.itemCards?.length) return null;
            return(
                <div>
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg">
                            {data?.title}
                            ({data?.itemCards?.length || 0})
                        </h3>
                        <button className="mr-10" onClick={()=>setIsOpen(!isOpen)}>
                            <i className="fa-solid fa-angle-down"></i>
                        </button>
                    </div>
                    <div className="h-4 bg-gray-200 my-2"></div>
                </div>
            )
        }
    }

    // When the food options are not closed(opened to display all the dishes by default)
    if(selected === 'veg'){
        if (!vegItems?.length) return null;
        return(
            <>
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">
                        {data?.title}
                        {` (${vegItems?.length})`}
                    </h3>
                    <button className="mr-10" onClick={()=>setIsOpen(!isOpen)}>
                        <i className="fa-solid fa-angle-up"></i>
                    </button>
                </div>
                {vegItems.map((card)=><MenuCard key={card?.card?.info?.id} item={card?.card?.info}/>)}
                <div className="h-4 bg-gray-200 my-4"></div>
            </>
                
        )
    }

    if(selected === 'non-veg'){
        if (!nonVegItems?.length) return null;
        // nonVegItems = data?.itemCards?.filter(card=>!('isVeg' in card?.card?.info));
        return(
            <>
                <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">
                        {data?.title}
                        {` (${nonVegItems?.length})`}
                    </h3>
                    <button className="mr-10" onClick={()=>setIsOpen(!isOpen)}>
                        <i className="fa-solid fa-angle-up"></i>
                    </button>
                </div>
                {nonVegItems.map((card)=><MenuCard key={card?.card?.info?.id} item={card?.card?.info}/>)}
                <div className="h-4 bg-gray-200 my-4"></div>
            </>
                
        )
        
    }

    return(
        <div>
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">
                    {data?.title}
                     ({data?.itemCards?.length || 0})
                </h3>
                <button className="mr-10" onClick={()=>setIsOpen(!isOpen)}>
                    <i className="fa-solid fa-angle-up"></i>
                </button>
            </div>
            {data?.itemCards?.map((card)=><MenuCard key={card?.card?.info?.id} item={card?.card?.info}/>)}
            <div className="h-4 bg-gray-200 my-4"></div>
        </div>
    )

}