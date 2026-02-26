import React from "react";

 const categories = [
   { name: "Jollof Delights", img: "/images/turkey.png" },
  { name: "Swallow & Soups", img: "/images/swallow&soup.png" },
  { name: "Grills & BBQ", img: "/images/Grills&BBQ.png" },
 { name: "Sweet Treats", img: "/images/Image (1).png" },
  { name: "Jollof Delights", img: "/images/swallow&soup.png" },
   { name: "Jollof Delights", img: "/images/Grills&BBQ.png" },
 ];

const specials = [
   {
     name: "Spicy Tilapia Pepper Soup",
     price: "₦3,500",
     img: "/images/spicyTilapia.png",
  },
   {
    name: "Jollof Rice & Fried Chicken",
     price: "₦3,500",
     img: "/images/turkey.png",
   },
   {
     name: "Jollof Rice & Fried Chicken",
     price: "₦3,500",
     img: "/images/turkey.png",
   },
   {
     name: "Jollof Rice & Smoked Chicken",
     price: "₦4,500",
     img: "/images/turkey.png",
   },
   {
     name: "Jollof Rice & Fried Chicken",
     price: "₦4,500",
     img: "/images/Image (2).png",
   },
   {
     name: "Egusi Soup & Pounded Yam",
     price: "₦4,500",
     img: "/images/Eugusi&pounded.png",
   },
 ];

 const Subhome = () => {
   return (
     <div className="home">

       {/* POPULAR CATEGORIES */}
       <section className="categories">
         <h2>Popular Categories</h2>

         <div className="category-grid">
           {categories.map((item, index) => (
             <div className="category-card" key={index}>
               <img src={item.img} alt={item.name} />
               <p>{item.name}</p>
             </div>
           ))}
         </div>
       </section>


       {/* CHEF SPECIALS */}
       <section className="specials">
         <h2>Chef's Specials</h2>

         <div className="special-grid">
           {specials.map((food, index) => (
             <div className="food-card" key={index}>
               <img src={food.img} alt={food.name} />

               <div className="food-info">
                 <h4>{food.name}</h4>
                 <p className="desc">
                   Our signature jollof rice, cooked to perfection.
                 </p>

                 <div className="food-bottom">
                   <span>{food.price}</span>
                   <button>Add to cart</button>
                 </div>
               </div>
             </div>
           ))}
         </div>
       </section>


       {/* PROMO BANNER */}
       <section className="promo">
         <div className="promo-content">
           <h2>Introducing Our New Menu Additions!</h2>
           <p>
            Explore exciting new dishes, crafted with the freshest <br></br>
           ingredients and authentic Nigerian flavors. Limited time <br></br>offer!
           </p>
           <button>Discover what's new</button>
         </div>
       </section>

     </div>
   );
 };

 export default Subhome;




