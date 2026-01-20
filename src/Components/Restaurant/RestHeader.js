import { useSelector } from "react-redux";
import { Link } from "react-router";
export default function RestHeader(){

    const cartCount = useSelector(state=>state.cartSlice.cartCount);

    return(
        <header className="flex justify-between px-10 fixed z-10 w-full top-0 bg-white shadow-md shadow-gray-100 items-center py-4 font-[Segoe UI]">
            
            <div className="flex gap-10 items-center">
                <img className="w-12 rounded-xl h-12" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpvzj57IQKxTNVRgecUjrsXbjXrgO_K7bpqscwBf9xxaMboYy1MNQNPU_8p3ajYMzR4J4&usqp=CAU"></img>
                <div className="flex items-center gap-1 text-sm ">
                    <span className="font-semibold mr-1 border-b-2">Other</span>
                    <span className="font-[500] text-gray-700">Delhi, India</span>
                    <i className="fa-solid text-orange-600 fa-angle-down"></i>
                </div>
            </div>
                
            <div className=" text-gray-700 font-bold flex gap-10 items-center">
                <a className="hover:text-[#ff4400]" target="_blank" href="https://www.swiggy.com/corporate/"><i className="mr-2 fa-solid fa-box-archive"></i>Swiggy Corporate</a>
                <a  className="hover:text-[#ff4400]" href="https://www.swiggy.com/search"><i className="fa-search fa-solid mr-2 "></i>Search</a>
                <a className="hover:text-[#ff4400]" href="https://www.swiggy.com/offers-near-me"><i className="fas fa-percent mr-2"></i>Offers <sup className="text-orange-400">NEW</sup></a>
                <a className="hover:text-[#ff4400]" href="https://www.swiggy.com/support"><i className="fa-solid fa-life-ring mr-2"></i>Help </a>
                <a className="hover:text-[#ff4400]" href="#"><i className="fa-regular fa-user mr-2"></i>Sign In </a>
                <Link to="/checkout" className="hover:text-[#ff4400] flex gap-2 justify-center items-center">
                    {cartCount === 0 ?
                        <i className="fa-solid fa-box"></i>
                        :
                        <div className="flex rounded justify-center px-1 font-extrabold items-center text-[12px] text-white bg-green-600">
                            <p className="w-[12px] text-center">{cartCount}</p>
                        </div>

                    }
                    <span>Cart</span>
                </Link>
            </div>

        </header>
    )
}