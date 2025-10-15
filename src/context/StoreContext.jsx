import { createContext, useEffect, useState } from "react";
import * as foodImages from '../assets/assets';

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const [cartItems, setCartItems] = useState({});
    const [menuData, setMenuData] = useState([
        {
            restaurant: "Mama's Kitchen",
            foods: [
                { id: 1, image: foodImages.jollof1, name: 'Jollof Rice', category: 'Jollof', price: 25, description: 'Spicy tomato-based rice dish', location: 'Accra, Ghana' },
                { id: 2, image: foodImages.friedRice, name: 'Fried Rice', category: 'Plain Rice', price: 20, description: 'Vegetable fried rice', location: 'Accra, Ghana' },
                { id: 3, image: foodImages.banku, name: 'Banku', category: 'Banku', price: 15, description: 'Fermented corn dough', location: 'Accra, Ghana' },
            ]
        },
        {
            restaurant: "Papa's Eatery",
            foods: [
                { id: 4, image: foodImages.waakye, name: 'Waakye', category: 'Waakye', price: 18, description: 'Rice and beans with stew', location: 'Kumasi, Ghana' },
                { id: 5, image: foodImages.fufu, name: 'Fufu', category: 'Fufu', price: 22, description: 'Pounded cassava and plantain', location: 'Kumasi, Ghana' },
                { id: 6, image: foodImages.spaghetti, name: 'Spaghetti', category: 'Noodles', price: 15, description: 'Tomato spaghetti', location: 'Kumasi, Ghana' },
            ]
        },
        {
            restaurant: "Uncle Joe's Spot",
            foods: [
                { id: 7, image: foodImages.indomie, name: 'Indomie Noodles', category: 'Noodles', price: 10, description: 'Instant noodles', location: 'Tamale, Ghana' },
                { id: 8, image: foodImages.friedYam, name: 'Fried Yam', category: 'Plain Rice', price: 12, description: 'Fried yam slices', location: 'Tamale, Ghana' },
                { id: 9, image: foodImages.coconutRice, name: 'Coconut Rice', category: 'Plain Rice', price: 20, description: 'Rice cooked in coconut milk', location: 'Tamale, Ghana' },
            ]
        }
    ]);
    const [filterCategory, setFilterCategory] = useState('All');

    const addToCart = (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        }
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = null;
                menuData.forEach(restaurant => {
                    restaurant.foods.forEach(food => {
                        if (food.id === parseInt(item)) {
                            itemInfo = food;
                        }
                    });
                });
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    const addMenuItem = (restaurantName, item) => {
        setMenuData(prev => {
            const existingRestaurant = prev.find(r => r.restaurant === restaurantName);
            if (existingRestaurant) {
                return prev.map(r =>
                    r.restaurant === restaurantName
                        ? { ...r, foods: [...r.foods, { ...item, id: Date.now() }] }
                        : r
                );
            } else {
                return [...prev, { restaurant: restaurantName, foods: [{ ...item, id: Date.now() }] }];
            }
        });
    };

    const contextValue = {
        menuData,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        filterCategory,
        setFilterCategory,
        addMenuItem
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
