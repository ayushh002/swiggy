import {createSlice} from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name:'cartSlice',
    initialState: {
        // We will disptach each item(whole object of details of each dish) which has been added to the cart
        // for displaying it in the checkout page
        item: [],
        cartCount: 0
    },
    // We will make three reducers two of them would be used for just increasing/decreasing the count of 
    // each item being added and one will be Add (for the first time to add that dish into the item array
    // and start the count with 1)

    reducers:{
        addItem:(state, action)=>{
            state.cartCount++;
            // We are creating a new obj with an extra field and pushing it 
            state.item.push({...action.payload,quantity:1});
        },
        decrementItem: (state,action)=>{
            state.cartCount--;
            const dish = state.item.find(item=>item.id === action.payload.id);
            if(dish.quantity>1)
                dish.quantity--;
            else
                state.item = state.item.filter(item=>item.id!=action.payload.id);
                
            
        },
        incrementItem: (state,action)=>{
            state.cartCount++;
            state.item.forEach(item=>{
                if(item.id === action.payload.id)
                    item.quantity++;
            })
        }
    }
})

export const {addItem, decrementItem, incrementItem} = CartSlice.actions;

export default CartSlice.reducer;
