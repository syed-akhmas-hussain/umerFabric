import logo from "../assets/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "./utils/appStore";
import { useState } from "react";
import Cart from "./cart/Cart";

const Header = () => {
  const cartItems = useSelector((store: RootState) => store.cart.items);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  return (
    <>
    <header className="w-full h-20 z-10">
      <nav className="w-full flex items-center justify-between p-2 bg-black/10 opacity-80">
        <div className="w-1/12 ml-4">
          <img src={logo} alt="logo" className="object-contain" />
        </div>
        <div className="w-full px-4 cursor-pointer">
          <ul className="flex items-center justify-evenly">
            <NavLink to={"/"} className="text-2xl font-light hover:underline">
              Home
            </NavLink>
            <li className="text-2xl font-light hover:underline">
              <a href="#footer">About</a>
            </li>
            <li className="text-2xl font-light hover:underline">
              <a href="#footer">Contact us</a>
            </li>
            <li className="text-2xl font-light hover:underline" onClick={() => setIsCartOpen(!isCartOpen)}>
              <a href="#">
                <FontAwesomeIcon icon={faShoppingCart} size="sm" />
                <span className="text-xl"> {cartItems?.length} </span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>

      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 z-10 ${
          isCartOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Drawer */}
      <div
        className={`w-5/12 fixed z-20 top-0 right-0 h-full shadow-lg transform transition-transform duration-500 ease-linear ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Cart onClose={() => setIsCartOpen(false)} />
      </div>
    </>
  );
};
export default Header;
