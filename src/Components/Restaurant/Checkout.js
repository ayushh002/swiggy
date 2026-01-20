import RestHeader from "./RestHeader";
import { useSelector } from "react-redux";
import MenuCard from "./Menu/MenuCard";

export default function Checkout(){

    const items = useSelector(state=>state.cartSlice.item);
    return(
        <>
            <RestHeader/>
            <div className="w-[60%] mx-auto mt-30">
                <h2 className="text-center font-bold text-2xl">Checkout</h2>
                {items.map(item=><MenuCard key={item.id} item={item}/>)}
            </div>
        </>
    )
}