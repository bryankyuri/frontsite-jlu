import React, { useState, useRef, useEffect, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import Lottie from "lottie-react";
import { useTranslation } from "react-i18next";
import { AppContext } from "../context/AppContext";
import LanguageSwitcher from "./LanguageSwitcher";
import QuoteRequestSidebar from "./QuoteRequestSidebar";
import logoLottieData from "../components/Icon/logo/logo_lottie.json"; // Move file to src and import from there

const Navigation = ({
  deviceType,
  mobileOpacity = 100,
  enableScrollLogic = true,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lottieRef = useRef();
  const { t } = useTranslation();
  const { openQuoteForm } = useContext(AppContext);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Handle scroll event to change navigation opacity
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      // Only update scroll state if scroll logic is enabled for current URL
      if (enableScrollLogic) {
        setIsScrolled(scrollTop > 0);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [enableScrollLogic]);

  // Handle mouse events for Lottie animation
  const handleMouseEnter = () => {
    if (lottieRef.current) {
      lottieRef.current.setDirection(1);
      lottieRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (lottieRef.current) {
      lottieRef.current.setDirection(-1);
      lottieRef.current.play();

      // Function to check if animation reached beginning
      const checkAnimationProgress = () => {
        if (lottieRef.current && lottieRef.current.animationItem) {
          const currentFrame = lottieRef.current.animationItem.currentFrame;
          if (currentFrame <= 1) {
            lottieRef.current.stop();
            lottieRef.current.goToAndStop(0, true);
          } else {
            requestAnimationFrame(checkAnimationProgress);
          }
        }
      };

      requestAnimationFrame(checkAnimationProgress);
    }
  };
  console.log(enableScrollLogic, isScrolled, mobileMenuOpen);

  return (
    <>
      {deviceType === "desktop" ? (
        <header
          className={`bg-[#242021] fixed z-50 w-full text-[#EBE8E1] h-[50px] flex items-center py-[13px] px-[24px]`}
        >
          <nav className="w-full mx-auto flex justify-between items-center">
            <Link
              to="/"
              id="logoParallel"
              className="text-xl font-bold flex justify-center items-center w-[186px] cursor-pointer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <img src="/logo.png" alt="Logo" />
            </Link>

            <div className="space-x-[17px] text-[12px] font-medium">
              <NavLink to="/solutions-products">{t("navigation.solutionsProducts")}</NavLink>
              <NavLink to="/industries-use-cases">
                {t("navigation.industriesUseCases")}
              </NavLink>
              <NavLink to="/company">{t("navigation.company")}</NavLink>
              <NavLink
                to="/contact-us"
                // className={({ isActive }) =>
                //   isActive ? "" : "hover:font-medium"
                // }
              >
                {t("navigation.contactUs")}
              </NavLink>
            </div>

            <div className="flex items-center gap-4">
              <LanguageSwitcher variant="desktop" />
              <button 
                onClick={openQuoteForm}
                className="border-[1px] text-[12px] font-medium border-[#EBE8E1] rounded-[4px] text-[#EBE8E1] font-alter px-4 py-2 h-[30px] flex items-center hover:bg-[#EBE8E1] hover:text-black transition-colors"
              >
                {t("navigation.requestQuote")}
              </button>
            </div>
          </nav>
        </header>
      ) : (
        <>
          <header
            className={`fixed z-50 w-full text-black transition-all duration-300 border-b-[1px] border-[#EBE8E133]`}
            style={{
              backgroundColor: `rgba(255, 255, 255, ${
                enableScrollLogic
                  ? isScrolled
                    ? mobileMenuOpen
                      ? 1
                      : 1
                    : mobileMenuOpen
                    ? 1
                    : mobileOpacity / 100
                  : 1
              })`,
            }}
          >
            <nav className="w-full mx-auto py-[10px] px-[16px] flex justify-between items-center">
              <Link
                to="/"
                id="logoParallel"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-bold flex justify-center items-center w-[186px] cursor-pointer"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img
                  src="/logo.png"
                  alt="Logo"
                  className={`${
                    enableScrollLogic
                      ? isScrolled
                        ? mobileMenuOpen
                          ? "invert"
                          : "invert"
                        : mobileMenuOpen
                        ? "invert"
                        : ""
                      : "invert"
                  }`}
                />
              </Link>

              <div className="flex items-center gap-3">
                <LanguageSwitcher variant="mobile" enableScrollLogic={enableScrollLogic} isScrolled={isScrolled} mobileMenuOpen={mobileMenuOpen} />
                <button
                  onClick={toggleMobileMenu}
                  className="p-2 focus:outline-none"
                  aria-label="Toggle mobile menu"
                >
                  <div
                    className={`w-4 h-0.5 mb-1 transition-all ${
                      mobileMenuOpen
                        ? "transform rotate-45 translate-y-[6px]"
                        : ""
                    } ${
                      enableScrollLogic
                        ? isScrolled
                          ? mobileMenuOpen
                            ? "bg-black"
                            : "bg-black"
                          : mobileMenuOpen
                          ? "bg-black"
                          : "bg-white"
                        : "bg-black"
                    }`}
                  ></div>
                  <div
                    className={`w-4 h-0.5 mb-1 transition-all ${
                      mobileMenuOpen ? "opacity-0" : ""
                    } ${
                      enableScrollLogic
                        ? isScrolled
                          ? mobileMenuOpen
                            ? "bg-black"
                            : "bg-black"
                          : mobileMenuOpen
                          ? "bg-black"
                          : "bg-white"
                        : "bg-black"
                    }`}
                  ></div>
                  <div
                    className={`w-4 h-0.5 transition-all ${
                      mobileMenuOpen
                        ? "transform -rotate-45 translate-y-[-6px]"
                        : ""
                    } ${
                      enableScrollLogic
                        ? isScrolled
                          ? mobileMenuOpen
                            ? "bg-black"
                            : "bg-black"
                          : mobileMenuOpen
                          ? "bg-black"
                          : "bg-white"
                        : "bg-black"
                    }`}
                  ></div>
                </button>
              </div>
            </nav>
          </header>

          <div
            className={`fixed inset-0  z-40 transition-transform duration-300 ease-in-out text-black ${
              mobileMenuOpen ? "bg-white translate-y-0" : "-translate-y-full"
            }`}
            style={{ top: "44px" }}
          >
            <div className="w-full mx-auto px-[20px] pb-8 flex flex-col text-sm font-medium">
              <NavLink
                to="/solutions-products"
                className={({ isActive }) =>
                  `block py-3 border-b ${isActive ? "" : ""}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("navigation.solutionsProducts")}
              </NavLink>

              <NavLink
                to="/industries-use-cases"
                className={({ isActive }) =>
                  `block py-3 border-b ${isActive ? "" : ""}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("navigation.industriesUseCases")}
              </NavLink>

              <NavLink
                to="/company"
                className={({ isActive }) =>
                  `block py-3 border-b ${isActive ? "" : ""}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("navigation.company")}
              </NavLink>

              <NavLink
                to="/contact-us"
                className={({ isActive }) =>
                  `block py-3 border-b ${isActive ? "" : ""}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("navigation.contactUs")}
              </NavLink>
            </div>
          </div>
        </>
      )}
      
      {/* Quote Request Sidebar */}
      <QuoteRequestSidebar />
    </>
  );
};

export default Navigation;
