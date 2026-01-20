import { Link, useParams } from "react-router"
export default function SearchMenu({selected,setSelected}){

    const {id} = useParams();
    

    return(
        <div className="w-[60%] my-2 mx-auto">
            <h3 className="text-center my-4 text-gray-600 bold text-xl">MENU</h3>
            <Link to={`/city/delhi/${id}/search`}>
                <div className="rounded-xl relative font-bold mb-4 text-gray-700 w-full py-4 bg-gray-200">
                    <p className="text-center">Search or dishes</p>
                    <i className="absolute right-4 bottom-5 fa-search fa-solid"></i>
                </div>
            </Link>
            <div className="flex items-center gap-2 mt-2 mb-4">    
                <button onClick={()=>setSelected(selected === "veg"? null:"veg")} className={`${selected==='veg'?'bg-green-600':'bg-gray-50'} cursor-pointer border w-[80px] border-gray-400 py-2 flex justify-center rounded-full`}>
                    <img className="w-6 h-6" src="https://i.pinimg.com/736x/e4/1f/f3/e41ff3b10a26b097602560180fb91a62.jpg" ></img>
                    
                </button>
                <button onClick={()=>setSelected(selected === "non-veg"? null:"non-veg")} className={`${selected==='non-veg'?'bg-red-600':'bg-gray-50'} cursor-pointer border w-[80px] border-gray-400 py-2 flex justify-center rounded-full`}>
                    <img className="w-6 h-6" src="https://e7.pngegg.com/pngimages/344/498/png-clipart-computer-icons-computer-software-light-non-veg-food-angle-rectangle.png"></img>
                    
                </button>
                <button className="border w-[100px] text-gray-700 font-bold text-sm cursor-pointer border-gray-400 py-3 rounded-full">Bestseller</button>
            
            </div>
            <div className="h-[1px] bg-gray-300 my-6"></div>
        </div>
    )
    
}