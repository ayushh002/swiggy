import ReactDOM from "react-dom/client";
import Home from "./Components/Home";
import {BrowserRouter, Routes, Route} from "react-router";
import Restaurants from "./Components/Restaurants";
import RestaurantMenu from "./Components/Restaurant/RestaurantMenu";
import SearchRestDishes from "./Components/Restaurant/SearchRestDishes";
import GlobalStore from "./Store/Store";
import { Provider } from "react-redux";
import Checkout from "./Components/Restaurant/Checkout";

function App(){
    return(
        <Provider store={GlobalStore}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home/>}></Route>
                    <Route path="/restaurants" element={<Restaurants/>}></Route>
                    <Route path="/city/delhi/:id" element={<RestaurantMenu/>}></Route>
                    <Route path="/city/delhi/:id/search" element={<SearchRestDishes/>}></Route>
                    <Route path="/checkout" element={<Checkout/>}></Route>
                </Routes>
            </BrowserRouter>
        </Provider>
    )
}

const Root = ReactDOM.createRoot(document.getElementById('root'));
Root.render(<App/>);