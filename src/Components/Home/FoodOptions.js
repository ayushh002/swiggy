import foodItems,{foodItems2} from "../../Utils/FoodItems"
import FoodCard from "./FoodCard"
 
export default function FoodOptions(){

    return(
        <div className="overflow-x-scroll scroll-smooth w-[85%] mt-20 mx-auto" style={{ scrollbarWidth: "none" }}>
        <div className="flex gap-8" >
            {foodItems.map((item)=><FoodCard key={item.id} item={item}/>)}
        </div>
        <div className="flex gap-8">
            {foodItems2.map((item)=><FoodCard key={item.id} item={item}/>)} 
        </div>
        </div>
    )

}