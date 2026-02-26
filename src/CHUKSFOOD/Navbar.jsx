import React from 'react'
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";


const Navbar = () => {
    const [openMenu, setOpenMenu] = useState(false);

  return (
    <div>
      <nav>
      <span>Chuks Kitchen</span>

      <ul className={`navbarUl ${openMenu ? "showMenu" : ""}`}>
        <li><a href="#home">Home</a></li>
        <li><a href="#explore">Explore</a></li>
        <li><a href="#orders">My Orders</a></li>
        <li><a href="#account">Account</a></li>
      </ul>

      <button><a href="#signin">Login</a></button>

      <p className="ham" onClick={() => setOpenMenu(!openMenu)}>
        {openMenu ? <IoMdClose /> : <GiHamburgerMenu />}
      </p>
    </nav>
    </div>
  )
}

export default Navbar
