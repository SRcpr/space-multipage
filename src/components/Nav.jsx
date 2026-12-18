import React, { useState } from "react";
import { Link, NavLink } from "react-router";
import logo from "../assets/shared/logo.svg";
import hamburger from "../assets/shared/icon-hamburger.svg";
import close from "../assets/shared/icon-close.svg";
const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuList = [
    { name: "Home", number: "00", path: "/" },
    { name: "Destinations", number: "01", path: "/destination" },
    { name: "Crew", number: "02", path: "/crew" },
    { name: "Technology", number: "03", path: "/technology" },
  ];
  return (
    <div className=" flex justify-between border-2 p-6 md:p-0 md:ps-10 lg:ps-16 lg:pt-10 md:items-center border-red-600">
      <Link to="/" aria-label="logo" className="cursor-pointer shrink-0">
        <img src={logo} aria-hidden="true" />
      </Link>
      <button
        type="button"
        className="cursor-pointer md:hidden"
        aria-label="open menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <img src={hamburger} alt="" aria-hidden="true" />
      </button>
      {isOpen && (
        <div
          aria-hidden="true"
          className="bg-blue-900/15 fixed inset-0 z-20"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
      <div
        id="wrapper"
        className={`${isOpen ? "fixed top-0 right-0 w-56 min-h-dvh ps-8 z-50" : "hidden md:flex w-auto"} bg-blue-900/15 backdrop-blur-2xl border-2 border-red-600 flex flex-col gap-12 md:px-10 lg:px-16`}
      >
        <button
          type="button"
          aria-label="close menu"
          className="cursor-pointer py-8 self-end md:hidden"
          onClick={() => setIsOpen(false)}
        >
          <img src={close} alt="" aria-hidden="true" />
        </button>
        <ul className="flex flex-col gap-8  md:flex-row md:gap-3 lg:gap-12">
          {menuList.map((menu) => (
            <li key={menu.path}>
              <NavLink
                to={menu.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `${isActive ? "border-white" : "border-transparent hover:border-white/50"} flex  gap-3 uppercase text-white  border-r-3 md:border-r-0 md:border-b-3 md:py-9.5`
                }
              >
                <span className="text-preset-8-bold">{menu.number}</span>{" "}
                <span className="text-preset-8">{menu.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Nav;
