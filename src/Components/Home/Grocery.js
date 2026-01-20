import groceries from "../../Utils/groceries";

export default function Grocery(){

    return(
        <div className="my-30 w-[85%] mx-auto">
            <h2 className="font-bold text-2xl mb-8">Shop groceries on Instamart</h2>
            <div className="overflow-x-scroll scroll-smooth flex gap-x-10" style={{scrollbarWidth:"none"}}>
                {groceries.map(grocery=>{
                    return(
                        <div key={grocery.id} className="flex-shrink-0 flex flex-col items-center gap-4 w-38 text-center">
                            <a href={grocery?.action?.link}>
                                <img className="w-full h-45 object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+grocery?.imageId}/>
                            </a>
                            <h3 className="text-gray-700 text-[20px] font-bold">{grocery?.action?.text}</h3>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}