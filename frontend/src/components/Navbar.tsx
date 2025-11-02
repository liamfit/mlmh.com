import { FiMenu } from "react-icons/fi";
import { GrClose } from "react-icons/gr";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className="flex justify-center items-center text-sage m-auto left-1/2 translate-x-[-50%] h-14 p-4 z-20 fixed top-5 w-[90%]"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex justify-center flex-grow">
        <ul
          className={`md:static absolute md:flex text-center gap-6 [&>li]:cursor-pointer font-medium top-10 max-md:p-3 text-xl
        ${isOpen ? "w-full bg-cream opacity-95 gap-24" : "hidden gap-6"}
        md:bg-transparent
        `}
        >
          <li>
            <Link
              to="/"
              className={`${isOpen ? "mb-2" : ""
                } hover:text-sage/80 font-bold uppercase block`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`${isOpen ? "mb-2" : ""
                } hover:text-sage/80 font-bold uppercase block`}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
      <div className="md:hidden">
        <button
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="text-sage"
        >
          {isOpen ? <GrClose size={30} /> : <FiMenu size={30} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

