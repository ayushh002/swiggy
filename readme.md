> I have divided this whole react project into multiple fragements which contains detailed description of what i had done and what are the things seperated in many fragements so that it can be clearly understood:

> Fragement 1

  : Whenever we visit a website (request a website with its url), the data can be loaded in two ways:
    a. client side:
      -> First the server delivers the html file.
      -> Now the html contains css and script link so again two requests are made for these two files.
      -> After that if the JS file has some fetch operation so for that, again the server is requested to send the data through api call.
    b. server side: 
      -> All the above files and fetch operations are performed in the server and then a full html file is delivered. It means the data in rendered in server side and all the data through server is delivered only at once.

  : All the swiggy restraunts and other data is fetched on server side and then sent in an HTML file all at once. It means that the operations to fetch the data is not done by our own systen. The client already has that data in html file.
  : In this lecture, we are making the Header, FoodOption and Grocery for the Home Page(Home.js).
  : So we are taking the foodItems data from the html doc file line number somewhere around `13200 to 13600` of `tester.html` which is copied from the swiggy network doc and copying it in `FoodItems.js` to make FoodOptions. We have got the line number by searching the keyworks in the tester.js file - Command: `Ctrl+F`.
  : Similarly, we will search the keyword for groceries item in `tester.html` for the instamart groceries and then make a `groceries.js` file in `Utils`. It is from the line number: `13900 to 14000`.

-------------------------------------------------------------------------------------------------------

  > Fragement 2

  : We are making restaurants dine out in the `home.js` and for that we need the restaurants data so we will be searching it in `tester.html` using any of the hotel name: line no. - 14805.
  : Then after making the dineout page for the home. we will be making `/restaurant` page for the Food Delivery Option.
  : When we click on Food Delivery Option in the Header part of original swiggy app - another page opens - `swiggy/restaurants`, we can see all the data are fetched through API by inspecting the page and clicking to the 3rd file which starts from `v5?offset....` in the network. 
  So, if we want to check which link is used to the fetch all these data -> go to the Header of that fetch call. It has the link: `https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=28.7040592&lng=77.10249019999999&carousel=true&third_party_vendor=1` 
  : Using this link for API call, we can make the swiggy/restaurants page easily.

  : We will use Routing as in this restaurants page if we click over any restaurant from the restaurant chain, similar kind of page opens for every restaurant. It means that routing is performed there and content of the page is changed dynamically using different parameters, as it isn't possible to create different pages for all the restaurants. 

  : So we will make one component and display data dynamically using API i.e, render the component with specific API call for each restaurant using routing which will call the component in the Link tag having all the restaurant details.

  : If we see the fetch link for each restaurant: `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=498382&submitAction=ENTER` , the restaurantId is mentioned and all the other link's meta data is same, so if we pass the restaurant id dynamically through a base API call, like the API call for all the restaurants in swiggy/restaurants page, for each restaurant having ids of each restaurant, it will fetch the data specifically for a particular restaurants.

  : so let's first make the swiggy/restaurants page using API call having details of all the top restaurants in delhi and then we will use routing for each restaurant card by using a Link tag. If each of these top restaurant card is clicked we will use useParams to route to different pages for each restaurant based on its unique id.

  : But When we are calling that API it creates CORS issue, our browser checks that this API response in not allowing cross origin access in its header which means only Swiggy can call that API. Some APIs allow cross origin access like the Github user details API.

  : So, we can solve this issue by using an intermediate server that collects the data from the desired server(swiggy server here) and then return the data to us by modifying the Header part i.e, disabling the cors (allow cross origin). Intermediate Server Link: `https://cors-anywhere.herokuapp.com/`

-----------------------------------------------------------------------------------------------------

  > Fragement 3

  : We are making routes for the previously discussed swiggy/restaurants page and then different dynamic data for each restaurant page.

  : We tried everything to call the API using Proxy Url for the restaurant page data but it is continuously failing to fetch the data. Even we tried to make our own backend proxy server but it also doesn't work so we will call the API in the guest mode search bar and then copy the response to a file and use this data by using import. 

  : We are having all the data in different cards inside the card array of the response so we will make the first two cards from the response so we will copy these information to a file `RestaurantApi.js`. The name of those two cards are `RestChains.js` and `RestFoodOptions.js`.

  : After creating these two restaurant card data, we will finally use routing, when any restaurant card is clicked, from the restaurant chains, all the data about that restaurant should be displayed and that will only be one component having the data for each restaurant using its unique id in the api call.
 
  : We will use useParams as the id can be anything so we don't have to hardcode pages for every restaurant. We are using the path `/city/delhi/:id` for the element `RestaurantMenu` and add this to the Route in `main.js` file.

  : And we will use link tag in the main `restaurantChain.js` page for each restaurant card that should direct us to RestaurantMenu page with its unique id so that the data can be fetched there through its id.

  : Until the data is fully loaded, we will show shimmer effect to the users so that the UI doesn't look bad.

  : For the Api call of each restaurant we are modifying the header of the response by mimicing a web browser request so that our browser doesn't restrict the data through cors, for this we had to use an extension `Allow Cors - Cors Anywhere` and turn it on during the file is running in the chrome.

  : After this API call we will make the UI which shows the desired data on the basic of which restaurant is clicked. Here we can see that if we go back and again come to the same restaurant the data is being fetched again but this doesn't occur in live applications as once the data is fetched then it keeps the data for some time. But, here, our data is fetched again due to the reason that when we perform routing, react clears the previous routes' data and all the states by default.

  : So we can use redux store to keep all these information globally that is not cleared on routing to different paths. Or, we can use local storage or useQuery hook.

-----------------------------------------------------------------------------------------------------

  > Fragement 4

  : We are making the UI for a particular restaurant which open upon clicking any restaurant. When we are making the recommended or veg items or non veg items we can see that there are many cards inside recommended or veg or others so we have figured out one way of filtering out cards and that is the `title` attribute inside each card - `groupedCard.cardGroupMap.REGULAR.cards`. It means we are displaying that card whose title is given.

-----------------------------------------------------------------------------------------------------
 
  > Fragement 5

  : We are implementing the feature of filtering out the data based on veg and non veg buttons - we can acheive this by filtering the menu cards one the basic of a flag variable which is already there in each menu API data by the name of `isVeg` if the item is Veg. We will create two buttons one for veg another for non-veg.
    -> Three cases:
      a. Initially both the buttons are off so all the veg and non veg items are displayed.
      b. Secondly, if we click veg button then veg menu items are displayed.
      c. Then, if we click the non-veg button the veg button turns off automatically and non-veg items are displayed and vice-versa.

  : So we will modify our code in RestaurantMenu: we will have to filter the data by veg and non veg by making a state variable in the RestaurantMenu and passing them as a props to search bar which will filter

  : Next, we will implement the search option which shows the menus on the basis of keywords. We will use Routing, once the search button is clicked, another page opens and there we will fetch the data by using another API call which has query attribute that searches for items using that query with the input keywords. 

  : So, we will attach that keyword dynamically in the API url from the input and then display it in the same page. We will fetch the data every time the search input is changed i.e, we will apply `OnChange`. 

  : API Link: `https://www.swiggy.com/dapi/menu/pl/search?lat=28.7040592&lng=77.10249019999999&restaurantId=16866&isMenuUx4=true&query=ta&submitAction=ENTER` , here `ta` is the search keyword taken from the input.

  : Now We have noticed that the swiggy doesn't send data when we call this API. It only sends the data when the swiggy web app is opened in any other tab. Also we can't do it using any middle proxy server as there also swiggy app is not opened inside it.

  : This happens because the browser sends the cookies to the server to check that is the swiggy web app opened in browser and sends data only if it is opended. We can do it by making our own backend server.

  : So, We have to make our own search functionality as we won't be able to call the API for now. For that we will store all the response from the Main Menu items api call in an array and apply filter option there on the basis of the keywords from the search input.

  : Let's Start with Routing : use path - `city/delhi/${idOfRestaurant}/search`

  : We can observe in the original swiggy search that the items are shown only when the search input length is 2 or more so we will also apply the condition: InputDishes.length>1

------------------------------------------------------------------------------------------------

  > Fragement 6
  
  : We will create cart functionality using Redux Global state i.e, ADD to cart button functionality.

  : We will create the count of cart as a global state and create a counter variable for each dish item and then increment the global counter wheneven any dish item's count variable is incremented.

  : At first each dish item will show the add button (i.e, when the counter of each dish is zero) then when the counter is icreased two buttons (increment/decrement) will be displayed along with the current count of that particular dish.  

  : We will make the seperate count of each dish in `MenuCard.js` and use increment and decrement functionalities there only.

  : After that for the total items added in cart we will make total cart count in the global store which will be accessible anywhere. And then if we click add, + or - in MenuCard.js, it dispatches the globally made actions(incrementItem, decrementItem, addItem) for cart count from there and the cart count is updated by. We will import the store to the main.js file so that it is accessible from anywhere.

  : After creating the global cartCount we have created a check out page which uses useSelector to display each dish from the items array(items which are added in the cart) of the global store.

  : But when we made that page we realized that there is a mistake that when go to checkout page by adding some items and then go back to that restaurant page the data is again fetched from the api and all the dishes which we added to cart is initialized with the count 0 and shows ADD option inspite of the fact that these items have already been added to the cart. This happens because data is again fetched when we go back to that page and the UI is re-rendered with that data i.e, when we route to different path then react clears all the data of previous routed path by default.

  : So we have to make a global state of the count of each dishes and this will solve our problem.

  : By this global state we can even apply -, + items in the checkout option and every where the correct count of items added to the cart will be displayed.

  : Optimized method: rather than making and updating the count variable using useState we will use useSelector to use the count of the item through its quantity field which is added in the cart and if it is not availabe then we will keep the count 0 by default and if the 0 count item is added to cart then that time it fetches the count using the quantity added in the global items array. 

  : So this won't make the count varible 0 when we route to different paths and by this the increment and decrement functionality can be acheived in the checkout option as well. It's the best optimization and it solved 2 to 3 problems together.

  : Also when we loaded the data of a particular restaurant and go back and again try to come to the same restaurant then it fetches the data again. But we can optimize this also by fetching the data in the global state for each restaurant when clicked so it will only load the data one time for each different restaurant.
