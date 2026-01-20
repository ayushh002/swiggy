import { useState } from "react"
import { incrementItem, decrementItem, addItem } from "../../../Store/CartSlice";
import { useDispatch, useSelector } from "react-redux";


export default function MenuCard({item}){

    // const [count,setCount] = useState(0);
    const items = useSelector(state=>state.cartSlice.item);
    const element = items.find(dish=>dish.id===item.id)
    const count = element ? element.quantity : 0;

    const dispatch = useDispatch();
    

    // Items added for the first time
    function handleAddItem(){
        // setCount(1);
        // sending the item data as an object in the form of payload
        dispatch(addItem(item)); 
    }

    function handleIncrementItem(){
        // setCount(count+1);
        // sending the item data just to increase its count in the checkout
        dispatch(incrementItem(item)); 
    }

    function handleDecrementItem(){
        // setCount(count+1);
        // sending the item data just to decrease its count in the checkout
        dispatch(decrementItem(item)); 
    }

    // We have till now handled the cases of only one restaurant but when we
    // go to another restaurant after adding some dishes to card, it still 
    // adds to the total cart but in the real swiggy we can add the items
    // from two different restautants together. We tried to achieve this 
    // by the condition checking of empty item array of the slice by using
    // use selector but it is a wrong approach as it wouldn't add items 
    // if we apply this global empty item array check list for the different 
    // dishes of the same restaurant 


    return( 
        <div key={item?.id}>
            <div className="flex items-center justify-between mt-4" >
                
                <div className="w-[70%] text-gray-800">
                    <img className="h-4 w-4" src={`${'isVeg' in item ? 'https://i.pinimg.com/736x/e4/1f/f3/e41ff3b10a26b097602560180fb91a62.jpg':'https://e7.pngegg.com/pngimages/344/498/png-clipart-computer-icons-computer-software-light-non-veg-food-angle-rectangle.png'}`}></img>
                    <h4 className="font-bold text-lg">{item?.name}</h4>
                    <p className="font-semibold">₹ {Number(item?.defaultPrice || item?.price)/100}</p>
                    {item?.ratings?.aggregatedRating?.rating && (
                        <div className="flex my-2 font-semibold text-sm gap-1 items-baseline">
                            <i className="text-sm text-green-600 fa-solid fa-star"></i>
                            <p className="text-green-600">{item?.ratings?.aggregatedRating?.rating}</p>
                            <p>({item?.ratings?.aggregatedRating?.ratingCountV2})</p>
                        </div>
                    )}
                    
                    <p className="my-1 text-sm">{item?.description}</p>
                </div>
                <div className="relative w-[20%] h-full">
                    <img className="w-full rounded-xl h-[100%] object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+item?.imageId}/>
                    { count === 0 ? 
                        <button onClick={handleAddItem} className="font-bold cursor-pointer text-lg border border-gray-300 rounded-lg shadow-sm w-[100px] py-2 absolute bottom-4 bg-white left-7 text-green-600" >ADD</button>
                        : 
                        <div className="flex items-center justify-around border border-gray-300 rounded-lg shadow-sm w-[100px] py-2 absolute bottom-4 bg-white left-7 text-green-600">
                            <button className=" font-md text-xl cursor-pointer" onClick={handleDecrementItem}>━</button>
                            <span className="font-bold text-xl" >{count}</span>
                            <button className=" font-bold text-xl cursor-pointer" onClick={handleIncrementItem}>+</button>
                        </div>

                    }
                    <p className="text-gray-500 text-sm text-center mt-4">Customisable</p>
                </div>
            </div>
            <div className="h-[1px] my-4 bg-gray-300"></div>
        </div>
    )
}