import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import { MdClose } from "react-icons/md";

const initialCart = [
    {
        id: 1,
        name: "Jollof Rice & Fried Chicken",
        desc: "With plantain, extra pepper sauce",
        price: 3200,
        img: "/images/myOrder1.png",
        qty: 1,
    },
    {
        id: 2,
        name: "Jollof Rice & Fried Chicken",
        desc: "With plantain, extra pepper sauce",
        price: 3200,
        img: "/images/myOrder2.png",
        qty: 1,
    },
    {
        id: 1,
        name: "Jollof Rice & Fried Chicken",
        desc: "With plantain, extra pepper sauce",
        price: 3200,
        img: "/images/myOrder3.png",
        qty: 1,
    },
    {
        id: 2,
        name: "Jollof Rice & Fried Chicken",
        desc: "With plantain, extra pepper sauce",
        price: 3200,
        img: "/images/myOrder1.png",
        qty: 1,
    },
];

const MyOrder = () => {
    const [cartItems, setCartItems] = useState(initialCart);


    const increaseQty = (id) => {
        const updatedCart = cartItems.map((item) =>
            item.id === id ? { ...item, qty: item.qty + 1 } : item
        );
        setCartItems(updatedCart);
    };


    const decreaseQty = (id) => {
        const updatedCart = cartItems.map((item) =>
            item.id === id && item.qty > 1
                ? { ...item, qty: item.qty - 1 }
                : item
        );
        setCartItems(updatedCart);
    };


    const removeItem = (id) => {
        const updatedCart = cartItems.filter((item) => item.id !== id);
        setCartItems(updatedCart);
    };

    return (
        <section id="orders" >
            <div className="orderContainer" >
                <div className="orderContainer1">
                    <h2>Your Cart</h2>

                    {cartItems.map((item) => (
                        <div className="cartItem" key={item.id}>

                            <img src={item.img} alt={item.name} />

                            <div className="itemDetails">
                                <h3>{item.name}</h3>
                                <p>{item.desc}</p>
                            </div>

                            {/* Quantity Controls */}
                            <div className="qtyControl">
                                <button
                                    className="iconBtn"
                                    onClick={() => increaseQty(item.id)}
                                >
                                    <FaPlus />
                                </button>

                                <span>{item.qty}</span>

                                <button
                                    className="iconBtn"
                                    onClick={() => decreaseQty(item.id)}
                                >
                                    <FaMinus />
                                </button>
                            </div>

                            {/* Price multiplies by quantity */}
                            <div className="price">
                                ₦{(item.price * item.qty).toLocaleString()}
                            </div>

                            {/* Remove */}
                            <button
                                className="removeBtn"
                                onClick={() => removeItem(item.id)}
                            >
                                <MdClose />
                            </button>
                        </div>
                    ))}

                    <p className="addMore">+ Add more items from Chuks Kitchen</p>
                </div>
            </div>
        </section>



    );
};

export default MyOrder;