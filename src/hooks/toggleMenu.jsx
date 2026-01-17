import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

export function useToggleMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggle = () => {
    if (!isOpen) {
      gsap.to(menuRef.current, {
        display: "flex",
        height: 300,
        opacity: 1,
        duration: 0.3,
        ease: "power3.out",
      });
    } else {
      gsap.to(menuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.2,
        ease: "power3.in",
      });
    }

    setIsOpen((prev) => !prev);
  };

  return { isOpen, toggle, menuRef };
}
