import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
} from "react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchData,
  fetchLatestWorks,
  fetchVideoBanners,
  fetchWorks,
} from "../api/index";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import styles from "../styles/Home.module.scss";
import stylesWork from "../styles/Works.module.scss";
import { IconTriangle } from "../components/Icon/IconTriangle";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { FadeInSection } from "../components/FadeInSection";
import { video } from "framer-motion/client";
import { debounce } from "lodash";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useGoogleAnalytics } from "../hooks/useGoogleAnalytics";
import TextAnimation from "../components/TextAnimation";
import AnimatedTextPerWord from "../components/AnimatedTextPerWord";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { IndonesiaMapWithMarkers } from "../components/Icon/IndonesiaMapWithMarkers";

const Company = () => {
  const { vh, deviceType, isMobile } = useContext(AppContext);
  const { t } = useTranslation();

  // Initialize basic Google Analytics page tracking
  useGoogleAnalytics();

  // Handle scroll down when View More button is clicked
  const handleViewMore = () => {
    window.scrollBy({
      top: window.innerHeight - 44, // 100vh
      behavior: "smooth",
    });
  };

  const values = [
    {
      title: t("company.values.value1.title"),
      description: t("company.values.value1.description"),
      image: "/value-1.png",
    },
    {
      title: t("company.values.value2.title"),
      description: t("company.values.value2.description"),
      image: "/value-2.png",
    },
    {
      title: t("company.values.value3.title"),
      description: t("company.values.value3.description"),
      image: "/value-3.png",
    },
  ];

  const leadership = [
    {
      name: t("company.leadership.leader1.name"),
      position: t("company.leadership.leader1.position"),
      image: "/leader.png",
    },
    {
      name: t("company.leadership.leader2.name"),
      position: t("company.leadership.leader2.position"),
      image: "/leader.png",
    },
    {
      name: t("company.leadership.leader3.name"),
      position: t("company.leadership.leader3.position"),
      image: "/leader.png",
    },
  ];

  return (
    <div className={styles.home}>
      <div className="w-full h-[calc(100vh)] lg:h-[calc(100vh-50px)] bg-[#000] relative">
        <FadeInSection delay={0.3} rootMargin="0px 0px" noSlide={true}>
          {!isMobile ? (
            <div
              id="homeBanner"
              className="w-full h-[calc(100vh)] lg:h-[calc(100vh-50px)] relative overflow-hidden flex flex-col items-center justify-center"
              style={{
                backgroundColor: "black",
                backgroundImage: `url('/companybanner.png')`,
                backgroundSize: !isMobile ? "100% 100%" : "100% auto",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundOpacity: 0.5,
              }}
            >
              <AnimatedTextPerWord
                text={t("company.banner.headline")}
                className="w-[817px] lg:text-[64px] text-[28px] mb-2 font-bold text-center leading-[130%]"
                delay={0.3}
              />
              <motion.div
                className="text-[14px] text-[#EBE8E1] lg:mb-2 mb-4 font-medium w-[902px] text-center mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.5 }}
              >
                {t("company.banner.description")}
              </motion.div>
              <div className="absolute text-white bottom-6 w-full flex flex-col justify-center items-center">
                <button id="viewMoreButton" onClick={handleViewMore}>
                  <div className="flex justify-center items-center animate-bounce">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19 9L12 15L5 9"
                        stroke="white"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-[12px]">{t("company.banner.viewMore")}</span>
                </button>
              </div>
            </div>
          ) : (
            <div
              id="homeBanner"
              className="w-full h-[calc(100vh)] lg:h-[calc(100vh-50px)] relative overflow-hidden flex flex-col items-center justify-center"
            >
              <img
                src="/bg-company-mobile.png"
                className="absolute z-0 w-full"
              />
              <div
                className="w-full flex pb-[108px] flex-col justify-between item mb-4 h-[calc(100vh)] lg:h-[calc(100vh-50px)] overflow-hidden absolute z-1 top-0 text-white px-4"
                style={{
                  background:
                    "linear-gradient(180deg, #000000 21.94%, rgba(0, 0, 0, 0.6) 41.81%, rgba(0, 0, 0, 0.6) 69.37%, #000000 79.97%)",
                }}
              >
                <div className="mt-[108px] mb-[316px] text-[28px] font-bold leading-[110%]">
                  {t("company.banner.headline").replace(/<br \/>/g, ' ')}
                </div>
                <div className="text-[14px] text-[#EBE8E1] lg:mb-2 mb-4 font-medium w-full text-justify mt-6">
                  {t("company.banner.description")}
                </div>
              </div>
              <div className="absolute text-white bottom-6 w-full flex flex-col justify-center items-center z-2">
                <button id="viewMoreButton" onClick={handleViewMore}>
                  <div className="flex justify-center items-center animate-bounce">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M19 9L12 15L5 9"
                        stroke="white"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-[12px]">{t("company.banner.viewMore")}</span>
                </button>
              </div>
            </div>
          )}
        </FadeInSection>
      </div>
      <FadeInSection delay={0.3} rootMargin="0px 0px" noSlide={true}>
        <div
          className="w-full"
          style={{
            backgroundImage: isMobile
              ? "url('/bg-story-mobile.png')"
              : "url('/bg-story-desktop.png')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: isMobile ? "left bottom" : "right bottom",
            backgroundSize: isMobile ? "100% auto" : "auto 100%",
          }}
        >
          <div
            id="products"
            className="w-full lg:py-20 py-12 lg:px-6 px-4 mt-16 mb-12"
          >
            <div className="max-w-[1440px] mx-auto">
              {/* Header Section */}
              <div className="flex justify-between items-center lg:mb-[127px] mb-[68px]">
                <AnimatedTextPerWord
                  text={t("company.story.title")}
                  className="lg:text-[64px] text-center text-[28px] font-bold text-[#242021] leading-[130%] w-full"
                  delay={0.3}
                  endColor="#242021"
                />
              </div>
            </div>
            <div className="max-w-[1440px] mx-auto justify-center">
              {/* Header Section */}
              <div className="flex justify-center items-start mb-32 w-full lg:gap-x-[124px]">
                <motion.div
                  className="font-medium text-[#242021] text-[16px] lg:text-[20px]"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {t("company.story.foundingPhilosophy").split(' ').map((word, i, arr) => (
                    <React.Fragment key={i}>
                      {word}
                      {isMobile && i === 0 && <br />}
                      {i < arr.length - 1 && ' '}
                    </React.Fragment>
                  ))}
                </motion.div>
                <motion.div
                  className="flex flex-col gap-6 text-[12px] text-[#00000080] leading-[120%]"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <div className="w-full lg:max-w-[323px] max-w-[206px]">
                    {t("company.story.paragraph1")}
                  </div>
                  <div className="w-full lg:max-w-[323px] max-w-[206px]">
                    {t("company.story.paragraph2")}
                  </div>
                  <div className="w-full lg:max-w-[323px] max-w-[206px]">
                    {t("company.story.paragraph3")}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* Our Values Section */}
      <FadeInSection
        delay={0.3}
        rootMargin="0px 0px"
        noSlide={true}
        id="Our Values"
      >
        <div className="w-full bg-white lg:py-20 py-12 lg:px-6 px-4">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedTextPerWord
            text={t("company.values.title")}
            className="lg:text-[64px] text-[28px] font-bold text-[#242021] text-center mb-12 lg:mb-20 leading-[130%]"
            delay={0.3}
            endColor="#242021"
          />

          {/* Desktop Layout */}
          {!isMobile && (
            <motion.div
              className="grid grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {values.map((value, index) => (
                <div key={index} className="flex flex-col">
                  <div className="w-full aspect-[4/4] bg-[#EBE8E1] rounded-[8px] overflow-hidden mb-6">
                    <img
                      src={value.image}
                      alt={value.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-[20px] font-medium text-[#242021] mb-4 leading-[120%]">
                    {value.title}
                  </h3>
                  <p className="text-[14px] text-[#323232] leading-[118%] max-w-[343px]">
                    {value.description}
                  </p>
                </div>
              ))}
            </motion.div>
          )}

          {/* Mobile Layout */}
          {isMobile && (
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {values.map((value, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-[100px] h-[100px] bg-[#EBE8E1] rounded-[8px] overflow-hidden flex-shrink-0">
                    <img
                      src={value.image}
                      alt={value.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[14px] font-medium text-[#242021] mb-2 leading-[120%]">
                      {value.title}
                    </h3>
                    <p className="text-[12px] text-[#323232] leading-[118%]">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
        </div>
      </FadeInSection>

      {/* Our Leadership Section */}
      <FadeInSection
        delay={0.3}
        rootMargin="0px 0px"
        noSlide={true}
        id="Our Leadership"
      >
        <div className="w-full bg-white lg:py-20 py-12 lg:px-6 px-4">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedTextPerWord
            text={t("company.leadership.title")}
            className="lg:text-[64px] text-[28px] font-bold text-[#242021] text-center mb-12 lg:mb-20 leading-[130%]"
            delay={0.3}
            endColor="#242021"
          />

          {/* Desktop Layout */}
          {!isMobile && (
            <motion.div
              className="grid grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {leadership.map((leader, index) => (
                <div key={index} className="flex flex-col">
                  <div className="w-full aspect-[4/4] bg-[#EBE8E1] rounded-[8px] overflow-hidden mb-6">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-[20px] font-medium text-[#242021] mb-4 leading-[120%]">
                    {leader.name}
                  </h3>
                  <p className="text-[14px] text-[#A99F86] uppercase leading-[118%] max-w-[343px]">
                  {leader.position}
                </p>
              </div>
            ))}
            </motion.div>
          )}

          {/* Mobile Layout */}
          {isMobile && (
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {leadership.map((leader, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-[100px] h-[100px] bg-[#EBE8E1] rounded-[8px] overflow-hidden flex-shrink-0">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[14px] font-medium text-[#242021] mb-2 leading-[120%]">
                      {leader.name}
                    </h3>
                    <p className="text-[12px] text-[#A99F86] uppercase leading-[118%]">
                      {leader.position}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
        </div>
      </FadeInSection>

      <div id="Our Values"></div>
      <div id="Our Leasdership"></div>
      <FadeInSection
        delay={0.3}
        rootMargin="0px 0px"
        noSlide={true}
        id="products"
      >
        <div className="w-full bg-white lg:py-20 py-12 lg:px-6 px-4 mt-16 mb-0">
        <div className="max-w-[1440px] mx-auto">
          {/* Header Section */}
          <div className="flex justify-between items-center mb-32">
            <AnimatedTextPerWord
              text={t("company.clients.title")}
              className="lg:text-[64px] text-center text-[28px] font-bold text-[#242021] leading-[130%] w-full"
              delay={0.3}
              endColor="#242021"
            />
          </div>

          <motion.div
            id="customerlogo"
            className="grid lg:grid-cols-5 grid-cols-2 gap-x-6 gap-y-20 w-full max-w-[1440px] mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <div
                key={num}
                id="items"
                className="flex items-center justify-center w-full text-center"
              >
                <img src={`image${num}.png`} alt={`Customer logo ${num}`} />
              </div>
              ))}
          </motion.div>
          <motion.div
            className="w-full text-center mt-[148px] mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <span className="font-bold text-black">50+</span> {t("company.clients.stats")}
          </motion.div>
          <motion.div
            className="w-full flex justify-center items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <button className="rounded-[4px] border border-[#F73B30] text-[#242021] font-alter font-medium h-[51px] px-[16px] flex items-center justify-center hover:bg-[#F73B30] hover:text-white transition-colors">
              {t("company.clients.viewPortfolio")}
            </button>
          </motion.div>
        </div>
        </div>
      </FadeInSection>
    </div>
  );
};

export default Company;
