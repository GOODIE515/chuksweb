import React, { useState } from "react";
import Navbar from './Navbar'
import Home from './Home'
import "./chuksfood.css"
import Explore from './Explore'
import MyOrder from './MyOrder'
import Account from './Account'
import SignIn from './SignIn'
import Footer from './Footer'
const ChuksFoodCont = () => {
    const [showSignIn, setShowSignIn] = useState(false);
    return (

        <div>
            <Navbar />
            <Home />
            <Explore />
            <MyOrder />
            {showSignIn ? (
                <SignIn onSwitch={() => setShowSignIn(false)} />
            ) : (
                <Account onSwitch={() => setShowSignIn(true)} />
            )}
            
            <Footer />
        </div>
    )
}

export default ChuksFoodCont
