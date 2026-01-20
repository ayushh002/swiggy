import { useState,useEffect } from "react";
import { useParams } from "react-router";
import RestHeader from "./RestHeader";
import MenuHeader from "./Menu/MenuHeader";
import DealsForYou from "./Menu/DealsForYou";
import SearchMenu from "./Menu/SearchMenu";
import MainMenu from "./Menu/MainMenu";
import Shimmer from "./Shimmer";

export default function RestaurantMenu(){

    const {id} = useParams(); // Returns an object so we destructured it

    // Making a state variable to handle rendering of veg, non-veg or both
    const [selected,setSelected] = useState(null);

    const [data, setData] = useState([]);

    async function fetchRestMenu() {
        const swiggyUrl = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
        const response = await fetch(swiggyUrl, {
            headers: {
                // Mimic a browser request
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Accept': 'application/json',
            },
        });
        const data = await response.json();
        setData(data?.data?.cards); 

    }

    useEffect(()=>{
        fetchRestMenu();
    }, [])


    if(data.length === 0){
        return(
            <>
                <RestHeader/>
                <Shimmer/>
            </>
        )
    }

    return(
        <>
            <RestHeader/>
            <MenuHeader data={data}/>
            <DealsForYou offers={data?.[3]?.card?.card?.gridElements?.infoWithStyle?.offers}/>
            <SearchMenu selected={selected} setSelected={setSelected}/>
            <MainMenu data={data} selected={selected}/>
        </>
    )
}