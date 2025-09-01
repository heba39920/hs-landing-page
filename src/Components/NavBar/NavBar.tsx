import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { logo } from "../../assets/Images";

const NavBar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [toggled, setToggled] = useState(false);

  const navRef = useRef<HTMLDivElement | null>(null);

  // Handle scroll shadow / style
  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 0);
    handle();
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  // Close when clicking on a NavLink
  const handleNavigate = (): void => setToggled(false);

  // Close when clicking outside the menu (only when menu is open)
  useEffect(() => {
    const onClickOutside = (e: MouseEvent): void => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setToggled(false);
      }
    };

    if (toggled) {
      document.addEventListener("mousedown", onClickOutside);
      return () => document.removeEventListener("mousedown", onClickOutside);
    }
  }, [toggled]);

  const links = [
    { label: "Home", path: "home" },
    { label: "Features", path: "#" },
    { label: "Pricing", path: "#" },
    { label: "Docs", path: "#" },
    { label: "Blog", path: "#" },
  ];

  return (
    <header aria-label="Main navigation ">
      <nav
        ref={navRef}
        className={`text-[var(--text-color)]  py-[26px] ${
          scrolled ? "scrolled" : ""
        }`}
        aria-label="Site navigation"
      >
        <div className="flex md:flex-nowrap flex-wrap  items-center justify-between  ">
          <a aria-label="Site logo" href="#">
            <img src={logo} alt="logo" />
          </a>

          {/* Hamburger toggle (visible on small screens) */}
          <button
            data-collapse-toggle="navbar-default"
            onClick={() => setToggled((t) => !t)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center border border-white  rounded-lg md:hidden hover:bg-gray-500 transition focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-controls="navbar-default"
            aria-expanded={toggled}
            aria-label={toggled ? "Close menu" : "Open menu"}
          >
            <span className="sr-only">Toggle navigation</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>

          {/* Collapsible menu (left-aligned under the logo) and its items */}
          <div
            id="navbar-default"
            className={`${
              toggled ? "block" : "hidden"
            } w-full md:block md:w-auto`}
          >
            <ul className="flex flex-col md:flex-row gap-5  md:bg-transparent p-4 md:p-0 mt-4 md:mt-0 border md:border-0 rounded-lg md:rounded-none md:overflow-visible  lg:gap-9">
              {links.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.path}
                    className="flex items-center gap-3  "
                    aria-label={`${link.label} section`}
                    title={link.label}
                    onClick={handleNavigate}
                  >
                    {link.label}
                    <span className="sr-only">{link.label}</span>
                  </NavLink>
                </li>
              ))}

              {/* Inline action buttons inside the collapsible menu for small screens */}
              <li className="md:hidden">
                <div className="flex items-center gap-2 mt-2">
                  <button className="btn">sign in</button>
                  <button className="btn btn2">sign up</button>
                </div>
              </li>
            </ul>
          </div>
          {/* End left group */}

          <div className="hidden md:flex items-center gap-2 px-2 text-sm md:text-[16px]">
            <button className="btn">Login</button>
            <button className="btn btn2 ">
              Sign<span className="px-1">Up</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
