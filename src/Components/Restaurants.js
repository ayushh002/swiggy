import { useEffect, useState } from "react";
import RestHeader from "./Restaurant/RestHeader";
import RestFoodOptions from "./Restaurant/RestFoodOptions";
import RestChains from "./Restaurant/RestChains";

export default function Restaurants(){

    // const [RestData, setRestData] = useState([]);

    // async function fetchRestaurants(){
    //     const proxyUrl = "https://cors-anywhere.herokuapp.com/";
    //     const swiggyUrl = "https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=28.7040592&lng=77.10249019999999&carousel=true&third_party_vendor=1";

    //     const response = await fetch(proxyUrl + swiggyUrl);

    //     // const response = await fetch("http://localhost:3001/api/restaurants");
       
    //     const RestaurantsData = await response.json();

    //     setRestData(RestaurantsData);

    // }

    // useEffect(()=>{
    //     fetchRestaurants();
    // }, [])  // This doesn't work as swiggy is blocking it.
    // So, here also, we will have to copy the data from the API and store it to a file
    // We are storing all the restaurant chains data in the Utils/RestaurantApi.js

    return(
        <>  
            <RestHeader/>
            <RestFoodOptions/>
            <RestChains/>
        </>
    )
}