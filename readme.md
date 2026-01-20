I have divided this React project into multiple fragments. Each fragment explains what was implemented, why it was implemented, and how different parts of the application were structured so that the project can be clearly understood.

> Fragment 1
  ► Whenever we visit a website (request a website using its URL), data can be loaded in two major ways:
  1. Client-Side Rendering (CSR):
     - The server sends a basic HTML file.
     - The browser then downloads CSS and JavaScript files.
     - After JavaScript loads, API calls are made from the browser to fetch data.
     - The UI is rendered dynamically on the client side.
  2. Server-Side Rendering (SSR):
     - The server fetches data and renders the complete HTML.
     - The fully rendered HTML page is sent to the browser in one response.
     - This improves initial load performance and SEO.
  
  • Swiggy follows a hybrid approach where some data is embedded inside the HTML response and additional data is fetched later using APIs.
  • For learning purposes, the preloaded data present inside the HTML file (tester.html) was inspected using browser developer tools. Food items data was extracted from tester.html (approximately lines 13200 to 13600) and copied into FoodItems.js to build the Food Options section. Similarly, grocery-related data was extracted (approximately lines 13900 to 14000) and stored in groceries.js inside the Utils folder.
  • During this phase, the Header, FoodOptions, and Grocery components were created for the Home page (Home.js).

> Fragement 2
  ► The Dine-Out restaurants section was implemented on the Home page. Restaurant data was located inside tester.html by searching for restaurant names (around line 14805).
  ► After completing the Home page, a separate page was created for the Food Delivery feature, similar to Swiggy’s /restaurants page.
  ► By inspecting the network tab, it was observed that Swiggy fetches restaurant listings using an API endpoint. This API returns a list of restaurants, each containing a unique restaurant ID.
  ► Since it is not feasible to create separate pages for every restaurant, dynamic routing was implemented. A single component is reused, and different restaurant data is rendered dynamically based on the restaurant ID passed through the route.
  ► Each restaurant card uses a Link component to navigate to a dynamic route, passing the restaurant ID as a URL parameter.

> Fragement 3
  ► Dynamic routing was implemented using paths such as /city/delhi/:id, where the same component (RestaurantMenu) renders different restaurant data based on the ID.
  ► Direct API calls to Swiggy’s endpoints resulted in CORS issues because these APIs are restricted to Swiggy’s own domain. Proxy servers were tested, but they were unreliable and frequently blocked.
  ► As a workaround for learning purposes, API responses were copied manually and stored locally in files. From the restaurant listing API response, specific cards were extracted and saved in RestaurantApi.js. These were later used to render restaurant chains and food options.
  ► A shimmer loading effect was implemented to improve user experience while data is loading.
  ► It was observed that when navigating between routes, the component state resets because React unmounts components during route changes. This caused data to be refetched when revisiting a restaurant page.
  ► To optimize this behavior, global state solutions such as Redux, local storage, or query caching were considered to persist data across route changes.

> Fragement 4
  ► While building the UI for an individual restaurant page, it was observed that menu data is grouped into multiple sections such as Recommended, Veg, Non-Veg, and others.
  ► Each menu section can be identified using the title attribute present inside groupedCard.cardGroupMap.REGULAR.cards. Based on this title, specific menu sections were filtered and rendered dynamically.

> Fragment 5
  ► Veg and Non-Veg filtering functionality was implemented using the isVeg flag available in each menu item.
  ► Three states were handled:
    a. No filter selected – both Veg and Non-Veg items are displayed.
    b. Veg filter selected – only Veg items are displayed.
    c. Non-Veg filter selected – only Non-Veg items are displayed, and the Veg filter is turned off automatically.
  automatically.
  ► Filtering logic was implemented using state variables in RestaurantMenu and passed as props where required.
  ► Search functionality was also implemented. In the original Swiggy application, the search API sends data only when cookies are present and the Swiggy app is active in the browser. Due to these restrictions, the API could not be used directly.
  ► Instead, a local search feature was implemented by storing all menu items in an array and filtering them based on the search keyword entered by the user. A condition was applied to trigger the search only when the input length is greater than 1, similar to Swiggy’s behavior.

> Fragement 6
  ► Cart functionality was implemented using Redux for global state management.
  ► Each dish initially displays an ADD button. Once an item is added, increment and decrement buttons are displayed along with the current quantity.
  ► The quantity of each dish is maintained in the Redux store instead of local component state. This ensures that item counts do not reset when navigating between routes.
  ► Cart-related actions such as addItem, incrementItem, and decrementItem are dispatched from individual menu items. The global cart count is accessible throughout the application.
  ► A Checkout page was created using useSelector to display all items added to the cart along with their quantities.
  ► This optimized approach ensures consistent cart state across the entire application and prevents data loss during route changes. Additionally, restaurant data can be cached globally to avoid unnecessary refetching when revisiting the same restaurant. 
