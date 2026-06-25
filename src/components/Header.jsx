import React, { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", isOpen);
  }, [isOpen]);

  return (
    <header className="bg-white shadow sticky top-0 z-20">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">Plateful</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-x-4">
          <ul className="flex gap-x-4">
            <li><a className="hover:text-blue-500" href="#home">Home</a></li>
            <li><a className="hover:text-blue-500" href="#menu">Menu</a></li>
            <li><a className="hover:text-blue-500" href="#about">About</a></li>
            <li><a className="hover:text-blue-500" href="#contact">Contact</a></li>
          </ul>
        </nav>

        {/* Desktop Button */}
        <button className="hidden md:block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Get Started
        </button>

        {/* Hamburger — mobile only */}
        <div
          onClick={() => setIsOpen(true)}
          className="flex md:hidden cursor-pointer"
        >
          <GiHamburgerMenu size={30} />
        </div>
      </div>

      {/* Mobile Overlay — rendered outside the flex row */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden">
          <div className="bg-blue-900 w-[80%] min-h-screen flex flex-col justify-center items-center gap-4 py-3">
            {/* Close button inside overlay */}
            <div
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 cursor-pointer text-white"
            >
              <IoClose size={30} />
            </div>

            <nav>
              <ul className="flex flex-col gap-y-4 justify-center items-center text-white">
                <li onClick={() => setIsOpen(false)}><a className="hover:text-blue-500" href="#home">Home</a></li>
                <li onClick={() => setIsOpen(false)}><a className="hover:text-blue-500" href="#menu">Menu</a></li>
                <li onClick={() => setIsOpen(false)}><a className="hover:text-blue-500" href="#about">About</a></li>
                <li onClick={() => setIsOpen(false)}><a className="hover:text-blue-500" href="#contact">Contact</a></li>
              </ul>
            </nav>

            <button
              onClick={() => setIsOpen(false)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;