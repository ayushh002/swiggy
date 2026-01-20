
export default function FoodCard({item}){
 
    return(
        <div className="w-40 h-45 flex-shrink-0">
            <a href={item?.action?.link}>
                <img className="w-full h-full object-cover" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+item?.imageId}/>
            </a>
        </div>
    )
}