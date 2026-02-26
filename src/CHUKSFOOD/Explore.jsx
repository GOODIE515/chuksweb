import React, { useState } from 'react'
import chucksfood from "../data/chucksfood.json"
import { FaPlus } from "react-icons/fa";

const Explore = () => {

    const [categorySearch, setCategorySearch] = useState("Popular")

    function handleChange(e) {
        setCategorySearch(e.target.value)
    }
    const categoryNames = Object.keys(chucksfood.categories)

    return (
        <div id='explore'>
            <h1 className='exploreH1'>EXPLORE</h1>
            <div className='ExploreContainer'>
                <div className='exploreContent'>
                    <h1>Chuks Kitchen</h1>
                    <p>Chuks Kitchen Nigeria Home cooking 4.8 (1.2k)</p>
                </div>
            </div>

            <input onChange={handleChange} value={categorySearch} className='input' list="categories" placeholder="Search categories..." />

            <datalist id="categories">
                {categoryNames.map((category, index) => (
                    <option key={index} value={category} />
                ))}
            </datalist>

           {/* TO BE ABLE TO SEARCH FOOD */}
            <div className='foodGrid'>
                {chucksfood.categories[categorySearch]?.map((item, index) => (
                    <div className='foodCard' key={index}>
                        <img src={item.img} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p className='des'>{item.description}</p>
                        <div className='plusprice'>
                            <p>{item.price}</p>
                            <p className='icon'><FaPlus /></p>
                        </div>


                    </div>
                ))}
            </div>

        </div>
    )
}

export default Explore;
