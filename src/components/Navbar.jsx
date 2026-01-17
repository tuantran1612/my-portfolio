import gsap from "gsap";
import { navLinks } from "../constants/index.js";
import { useToggleMenu } from "../hooks/toggleMenu.jsx";
import { useGSAP } from "@gsap/react";

const Navbar = () => {
  const { menuRef, toggle, buttonRef, isOpen } = useToggleMenu();
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
      },
    });
    navTween.fromTo(
      "nav",
      { backgroundColor: "#fff" },
      {
        backgroundColor: "#fff",
        duration: 1,
        ease: "power1.inOut",
      }
    );
  });
  return (
    <nav className={`${isOpen ? "menu-open-smooth" : ""}`}>
      <div className="flex items-center gap-4 justify-between">
        <a href="#home" className="flex items-center logo-full">
          <img
            className="w-[60px] h-[60px]"
            src="/images/logo.png"
            alt="logo"></img>
        </a>
        <ul ref={menuRef} className={`menu md:flex items-center md:gap-2`}>
          {navLinks.map((links) => {
            return (
              <li key={links.id} className="">
                <a href={`#${links.id}`} title={links.title}>
                  <h3 className="text-base">{links.title}</h3>
                </a>
              </li>
            );
          })}
        </ul>
        <button
          ref={buttonRef}
          className={`toggle-menu ${isOpen ? "toggle" : ""}`}
          onClick={toggle}>
          <span className="line"></span>
          <span className="line"></span>
        </button>
        <div
          className={`menu-overlay ${isOpen ? "menu-open-smooth" : ""}`}
          onClick={toggle}></div>
      </div>
    </nav>
  );
};

export default Navbar;
