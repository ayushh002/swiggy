import { useState, useEffect } from "react";
import RestHeader from "./RestHeader";
import { Link, useParams } from "react-router";
import MenuCard from "./Menu/MenuCard";

export default function SearchRestDishes(){
    
    const {id} = useParams();

    const [InputDishes, setInputDishes] = useState('');

    const [dishesData, setDishesData] = useState([]);
    const [filteredDishes, setFilteredDishes] = useState([]);

    // Fetching all the dishes once and storing them in an array for searching
    async function fetchDishes(){

        // This API call brings an empty data so we can't use it , so we will call all the data with the previous
        // API whic has all the dishes details and apply filter by our own
        // const swiggyUrl = `https://www.swiggy.com/dapi/menu/pl/search?lat=28.7040592&lng=77.10249019999999&restaurantId=${id}&isMenuUx4=true&query=${InputDishes}`;
        
        const swiggyUrl = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
        const response = await fetch(swiggyUrl, {
            headers: {
                // Mimic a browser request
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Accept': 'application/json',
            },
        });
        const DishesData = await response.json();
        
        const tempData = DishesData?.data?.cards?.[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
        
        // Filtering the data which has the title attribute so that actual menu items are displayed 
        const filterData = tempData?.filter(items=>{
            return('title' in items?.card?.card && (items?.card?.card?.itemCards?.length || items?.card?.card?.categories?.length));
        });


         // Extracting individual dishes from nested structure (itemCards).
        let allDishes = [];
        filterData.forEach(data=>{
            const itemCards = (data?.card?.card?.itemCards);
            if(itemCards){
                itemCards.forEach(card=>{
                    if('info' in card?.card)
                    allDishes.push(card?.card?.info);
                })
            }

        })

        // removing duplicates using map
        let uniqueDishesMap = new Map();
        allDishes.forEach(dish=>{
            if(!(uniqueDishesMap.has(dish.id))){
                uniqueDishesMap.set(dish.id,dish);
            }
        })
        
        const uniqueDishesArray = Array.from(uniqueDishesMap.values());

        // Setting the data to the state variable
        setDishesData(uniqueDishesArray);

    }

    useEffect(()=>{
        fetchDishes();
    },[])  


    // Applying search everytime the input changes
    useEffect(()=>{

        if(InputDishes.length>1){

            const search = InputDishes.trim().toLowerCase();
            const filteredFinal = dishesData.filter(dish=>dish?.name?.toLowerCase().includes(search));
            setFilteredDishes(filteredFinal);
        }
        else{
            setFilteredDishes([]);
        }
    }, [InputDishes])  

    // Searching the keywords and displaying dishes among all the cards, Also there are so many duplicate
    // elements so we have to handle that case also.
    // Firstly, we will take out all the individual dishes item in an array then use map so that no 
    // duplicate dishes are there. After that we will apply search on that array using filter.    

    return(
        <>
            <RestHeader/>
            <div className="mt-25 w-[60%] text-gray-700 mx-auto border-b border-gray-300 items-center p-4 flex justify-between">
                <div className="flex gap-4 justify-around items-center flex-grow-1">
                    <Link to={'/city/delhi/'+id}><i className="fa-solid fa-arrow-left"></i></Link>
                    <input type="text" onChange={(e)=>setInputDishes(e.target.value)} value={InputDishes || ''} className="flex-grow-1 outline-none" placeholder="Search here..."></input>
                </div>
                <button onClick={()=>setInputDishes('')}>
                    <i className={`cursor-pointer fa-solid ${InputDishes?'fa-trash' : 'fa-magnifying-glass'}`}></i>
                </button>
            </div>

            <div className="w-[60%] min-h-[70vh] mx-auto my-10">
                {filteredDishes.length > 0 && (
                    filteredDishes.map((dish)=>{
                        return(
                            <MenuCard key={dish?.id} item={dish}/>
                        )
                    })
                )}
            </div>
        </>
    )
}