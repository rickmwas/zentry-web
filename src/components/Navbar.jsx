import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { TiLocationArrow } from "react-icons/ti";
import Button from "./Button";

const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];

const Navbar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(true);

  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current.play().catch((err) => {
        console.log("Audio playback blocked until user interaction", err);
      });
    } else {
      audioElementRef.current.pause();
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY === 0) {
        setIsNavVisible(true);
        if (navContainerRef.current) {
          navContainerRef.current.classList.remove("floating-nav");
        }
      } else if (currentScrollY > lastScrollY) {
        setIsNavVisible(false);
        if (navContainerRef.current) {
          navContainerRef.current.classList.add("floating-nav");
        }
      } else if (currentScrollY < lastScrollY) {
        setIsNavVisible(true);
        if (navContainerRef.current) {
          navContainerRef.current.classList.add("floating-nav");
        }
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      ref={navContainerRef}
      className={clsx(
        "fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6",
        isNavVisible ? "translate-y-0 opacity-100" : "-translate-y-32 opacity-0"
      )}
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          <div className="flex items-center gap-7">
            <img src="/img/logo.png" alt="logo" className="w-10 invisible" /> {/* Hidden logo placeholder, using custom svg styled shapes */}
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-blue-50" />
              <span className="h-2 w-2 rounded-full bg-blue-50" />
              <span className="text-blue-50 font-zentry uppercase tracking-wider text-sm font-bold">Zentry</span>
            </div>
            <Button
              id="product-button"
              title="Products"
              rightIcon={<TiLocationArrow />}
              containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"
            />
          </div>

          <div className="flex h-full items-center">
            <div className="hidden md:block">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="nav-hover-btn"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={toggleAudioIndicator}
              className="ml-10 flex items-center space-x-0.5 cursor-pointer"
              aria-label="Toggle Audio"
            >
              <audio ref={audioElementRef} src="/audio/loop.mp3" loop />
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={clsx("indicator-line", isIndicatorActive && "active")}
                  style={{ animationDelay: `${bar * 0.1}s` }}
                />
              ))}
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
