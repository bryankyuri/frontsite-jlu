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
import { useProductCategories } from "../hooks/useProductsData";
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

const Home = () => {
  const { vh, deviceType, isMobile, openQuoteForm } = useContext(AppContext);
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

  // Fetch products from API
  const { data: productCategories = [], isLoading: isLoadingProducts } = useProductCategories();
  
  // Get top 3 products ordered by display_order from all categories
  const products = React.useMemo(() => {
    const allProducts = productCategories.flatMap(category => 
      category.products || []
    );
    
    // Helper function to strip HTML tags and get plain text
    const stripHtml = (html) => {
      if (!html) return '';
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      return tmp.textContent || tmp.innerText || '';
    };
    
    // Sort by display_order and get top 3
    return allProducts
      .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
      .slice(0, 3)
      .map(product => {
        // Use highlight description if available, otherwise fall back to detail specs
        let description = '';
        if (product.highlightDescription) {
          description = product.highlightDescription.length > 100 
            ? product.highlightDescription.substring(0, 100) + '...' 
            : product.highlightDescription;
        } else {
          const plainText = stripHtml(product.detailSpecs);
          description = plainText.length > 100 
            ? plainText.substring(0, 100) + '...' 
            : plainText;
        }
        
        return {
          id: product.id,
          title: product.name,
          description: description,
          image: product.thumbnail?.[0] || product.images?.[0] || '/product1.png',
        };
      });
  }, [productCategories]);

  const strength = [
    {
      title: t("home.strength.item1.title"),
      desc: t("home.strength.item1.description"),
    },
    {
      title: t("home.strength.item2.title"),
      desc: t("home.strength.item2.description"),
    },
    {
      title: t("home.strength.item3.title"),
      desc: t("home.strength.item3.description"),
    },
    {
      title: t("home.strength.item4.title"),
      desc: t("home.strength.item4.description"),
    },
  ];

  return (
    <div className={styles.home}>
      <div
        id="homeBanner"
        className="w-full h-[calc(100vh)] lg:h-[calc(100vh-50px)] bg-[#242021] relative"
      >
        <FadeInSection delay={0.3} rootMargin="0px 0px" noSlide={true}>
          <div
            id="homeBanner"
            className="w-full h-[calc(100vh)] lg:h-[calc(100vh-50px)] relative overflow-hidden flex flex-col items-center justify-center"
            style={{
              backgroundColor: "#242021",
              backgroundImage: `url('/bg-home-banner.png')`,
              backgroundSize: !isMobile ? "100% 100%" : "auto 100%",
              backgroundPosition: "center",
            }}
          >
            <motion.div
              id="weFocusOn"
              className="text-[14px] text-[#EBE8E1] lg:mb-2 mb-4 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {t("home.banner.weFocusOn")}
            </motion.div>
            <AnimatedTextPerWord
              text={t("home.banner.headline")}
              className="max-w-[800px] w-full lg:text-[64px] text-[28px] mb-2 font-bold text-center leading-[130%]"
              delay={0.8}
            />
            <motion.button
              id="requestQuoteButton"
              onClick={openQuoteForm}
              className="rounded-[4px] font-medium  lg:mt-[34px] mt-[24px] bg-[#FED541] font-alter text-black h-[51px] w-[188px] flex items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.7 }}
            >
              {t("home.banner.requestQuote")}
            </motion.button>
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
                <span className="text-[12px]">{t("home.banner.viewMore")}</span>
              </button>
            </div>
          </div>
        </FadeInSection>
      </div>
      <FadeInSection
        delay={0.3}
        rootMargin="0px 0px"
        noSlide={true}
        id="homeMainContent1"
      >
        <div className="w-full mt-[104px] mb-[40px] flex flex-col justify-center items-center">
          <AnimatedTextPerWord
            text={t("home.section1.title")}
            className="max-w-[704px] mb-[24px] lg:text-[64px] text-center text-[28px] font-bold text-black leading-[130%]"
            delay={0.3}
            endColor="#000000"
          />
          <motion.div
            id="homeMainContent1Description"
            className="lg:max-w-[566px] max-w-[343px] mb-[24px] text-center text-[14px] text-black"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {t("home.section1.description")}
          </motion.div>
        </div>

        <div
          className="w-full flex flex-col px-4"
          style={{
            backgroundImage: "url('/Vector.png')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: isMobile ? "auto 100%" : "100% auto",
          }}
        >
          <motion.div
            id="homeMainContent1Image"
            className="mx-auto max-w-[640px] w-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img src="/conveyorHome.png" width={"100%"} height={"auto"}></img>
          </motion.div>
        </div>

        <motion.div
          id="homeMainContent1Cards"
          className="w-full grid grid-cols-1 lg:grid-cols-3 gap-x-6 gap-y-2 lg:mt-[-32px] mt-[-8px] px-6 mb-[68px] max-w-[1440px] mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="rounded-[8px] bg-[#F5F4F0] text-[#242021] flex flex-col p-6 lg:min-h-[230px] min-h-[166px]">
            <div className="lg:text-[24px] text-[18px] font-medium lg:mb-6 mb-4">
              {t("home.cards.card1.title")}
            </div>
            <div className="border-b border-[1px] border-[#32323233] w-full lg:mb-6 mb-4 " />
            <div className="lg:text-[16px] text-[14px] max-w-[265px] text-[#323232] leading-[110%]">
              {t("home.cards.card1.description")}
            </div>
          </div>

          <div className="rounded-[8px] bg-[#F5F4F0] text-[#242021] flex flex-col p-6 lg:min-h-[230px] min-h-[166px]">
            <div className="lg:text-[24px] text-[18px] font-medium lg:mb-6 mb-4">
              {t("home.cards.card2.title")}
            </div>
            <div className="border-b border-[1px] border-[#32323233] w-full lg:mb-6 mb-4 " />
            <div className="lg:text-[16px] text-[14px] max-w-[265px] text-[#323232] leading-[110%]">
              {t("home.cards.card2.description")}
            </div>
          </div>

          <div className="rounded-[8px] bg-[#F5F4F0] text-[#242021] flex flex-col p-6 lg:min-h-[230px] min-h-[166px]">
            <div className="lg:text-[24px] text-[18px] font-medium lg:mb-6 mb-4">
              {t("home.cards.card3.title")}
            </div>
            <div className="border-b border-[1px] border-[#32323233] w-full lg:mb-6 mb-4 " />
            <div className="lg:text-[16px] text-[14px] max-w-[265px] text-[#323232] leading-[110%]">
              {t("home.cards.card3.description")}
            </div>
          </div>
        </motion.div>
      </FadeInSection>
      <FadeInSection
        delay={0.6}
        rootMargin="10px 0px"
        noSlide={true}
        id="homeMainContent3"
      >
        <div className="w-full justify-center items-center mb-20 relative overflow-x-hidden overflow-y-hidden ">
          <motion.div
            id="homeMainContent2Map"
            className="scale-[2.3] md:scale-[1] mt-[200px] mb-[200px] overflow-x-hidden translate-x-[180px] md:mt-0 md:mb-0 md:translate-x-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <IndonesiaMapWithMarkers className="w-full h-auto mx-auto" />
          </motion.div>
          <div className="absolute w-full lg:bottom-[31px] bottom-[160px] flex justify-center items-center text-[#242021] text-center">
            <AnimatedTextPerWord
              text={t("home.section2.title")}
              className="lg:text-[64px] text-[28px] font-bold leading-[118%]"
              delay={0.6}
              endColor="#242021"
            />
          </div>
        </div>
      </FadeInSection>

      <FadeInSection
        delay={1}
        rootMargin="20px 0px"
        noSlide={true}
        id="homeMainContent4"
      >
        <div className="w-full justify-center items-center mb-20 relative lg:px-0 px-4">
          <div className="w-full max-w-[1296px] grid lg:grid-cols-2 grid-cols-1 gap-x-12 gap-y-[82px] mx-auto">
            <div className="border-t-[1px] border-[#EBE8E1] pt-6 flex">
              <div className="w-1/3 text-[48px] font-bold leading-[110%] text-[#EBE8E1]">
                01
              </div>
              <div className="w-2/3">
                <div className="w-full max-w-[234px] flex flex-col">
                  <div className="text-[20px] text-[#242021] font-medium mb-6">
                    {t("home.features.feature1.title")}
                  </div>
                  <div className="text-[14px] leading-[118%] text-[#323232]">
                    {t("home.features.feature1.description")
                      .split("<highlight>")
                      .map((part, i) => {
                        if (i === 0) return part;
                        const [highlighted, ...rest] = part.split("</highlight>");
                        return (
                          <React.Fragment key={i}>
                            <span className="text-[#F73B30] font-bold">{highlighted}</span>
                            {rest.join("</highlight>")}
                          </React.Fragment>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t-[1px] border-[#EBE8E1] pt-6 flex">
              <div className="w-1/3 text-[48px] font-bold leading-[110%] text-[#EBE8E1]">
                02
              </div>
              <div className="w-2/3">
                <div className="w-full max-w-[265px] flex flex-col">
                  <div className="text-[20px] text-[#242021] font-medium mb-6">
                    {t("home.features.feature2.title")}
                  </div>
                  <div className="text-[14px] leading-[118%] text-[#323232]">
                    {t("home.features.feature2.description")
                      .split("<highlight>")
                      .map((part, i) => {
                        if (i === 0) return part;
                        const [highlighted, ...rest] = part.split("</highlight>");
                        return (
                          <React.Fragment key={i}>
                            <span className="text-[#F73B30] font-bold">{highlighted}</span>
                            {rest.join("</highlight>")}
                          </React.Fragment>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t-[1px] border-[#EBE8E1] pt-6 flex">
              <div className="w-1/3 text-[48px] font-bold leading-[110%] text-[#EBE8E1]">
                03
              </div>
              <div className="w-2/3">
                <div className="w-full max-w-[234px] flex flex-col">
                  <div className="text-[20px] text-[#242021] font-medium mb-6">
                    {t("home.features.feature3.title")}
                  </div>
                  <div className="text-[14px] leading-[118%] text-[#323232]">
                    {t("home.features.feature3.description")
                      .split("<highlight>")
                      .map((part, i) => {
                        if (i === 0) return part;
                        const [highlighted, ...rest] = part.split("</highlight>");
                        return (
                          <React.Fragment key={i}>
                            <span className="text-[#F73B30] font-bold">{highlighted}</span>
                            {rest.join("</highlight>")}
                          </React.Fragment>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t-[1px] border-[#EBE8E1] pt-6 flex">
              <div className="w-1/3 text-[48px] font-bold leading-[110%] text-[#EBE8E1]">
                04
              </div>
              <div className="w-2/3">
                <div className="w-full max-w-[265px] flex flex-col">
                  <div className="text-[20px] text-[#242021] font-medium mb-6">
                    {t("home.features.feature4.title")}
                  </div>
                  <div className="text-[14px] leading-[118%] text-[#323232]">
                    {t("home.features.feature4.description")
                      .split("<highlight>")
                      .map((part, i) => {
                        if (i === 0) return part;
                        const [highlighted, ...rest] = part.split("</highlight>");
                        return (
                          <React.Fragment key={i}>
                            <span className="text-[#F73B30] font-bold">{highlighted}</span>
                            {rest.join("</highlight>")}
                          </React.Fragment>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>
      <FadeInSection
        delay={0.6}
        rootMargin="40px 0px"
        noSlide={true}
        id="products"
      >
        <div className="w-full bg-white lg:py-20 py-12 lg:px-6 px-4">
          <div className="max-w-[1440px] mx-auto">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-12">
              {!isMobile && <div className="w-[253px]" />}
              <AnimatedTextPerWord
                text={t("home.products.title")}
                className="lg:text-[64px] text-[28px] font-bold text-[#242021] leading-[130%]"
                delay={0.6}
                endColor="#242021"
              />
              {!isMobile && (
                <Link to="/solutions-products">
                  <motion.button
                    className="rounded-[4px] border border-[#F73B30] text-[#242021] font-alter font-medium h-[51px] px-6 flex items-center justify-center hover:bg-[#F73B30] hover:text-white transition-colors"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                  >
                    {t("home.products.exploreAll")}
                  </motion.button>
                </Link>
              )}
            </div>
            <motion.div
              id="productList"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.8 }}
            >
              {isLoadingProducts ? (
                <div className="text-center py-12">
                  <p className="text-[#323232]">{t("common.loading")}</p>
                </div>
              ) : (
                <>
                  {/* Desktop Grid View */}
                  {!isMobile && (
                    <div className="grid grid-cols-3 gap-6">
                      {products.map((product) => (
                        <div
                          key={product.id}
                      className="flex flex-col bg-white group cursor-pointer"
                    >
                      <div className="w-full aspect-square bg-[#EBE8E1] rounded-[8px] mb-6 overflow-hidden flex items-center justify-center">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-full object-contain p-12 group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="text-[20px] font-medium text-[#242021] mb-6 leading-[110%] pb-6 border-b border-[#32323233]">
                        {product.title}
                      </h3>
                      <p className="text-[14px] text-[#323232] leading-[118%] max-w-[323px] w-full">
                        {product.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Mobile Swiper View */}
              {isMobile && (
                <>
                  <Swiper
                    modules={[Pagination]}
                    spaceBetween={16}
                    slidesPerView={1.2}
                    pagination={{
                      clickable: true,
                      bulletClass: "swiper-pagination-bullet",
                      bulletActiveClass: "swiper-pagination-bullet-active",
                    }}
                    className="products-swiper mb-8"
                  >
                    {products.map((product) => (
                      <SwiperSlide key={product.id}>
                        <div className="flex flex-col bg-white">
                          <div className="w-full aspect-square bg-[#EBE8E1] rounded-[8px] mb-4 overflow-hidden flex items-center justify-center">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-full h-full object-contain p-6"
                            />
                          </div>
                          <h3 className="text-[18px] font-bold text-[#242021] mb-3 leading-[110%]">
                            {product.title}
                          </h3>
                          <p className="text-[14px] text-[#323232] leading-[118%]">
                            {product.description}
                          </p>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  <motion.div
                    className="flex justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                  >
                    <Link to="/solutions-products" className="w-full max-w-[343px]">
                      <button className="rounded-[4px] border border-[#F73B30] text-[#F73B30] font-alter font-medium h-[51px] w-full flex items-center justify-center">
                        {t("home.products.exploreAll")}
                      </button>
                    </Link>
                  </motion.div>
                </>
              )}
              </>
              )}
            </motion.div>
          </div>

          <style jsx>{`
            .products-swiper {
              padding-bottom: 50px;
            }
            .products-swiper .swiper-pagination {
              bottom: 0;
            }
            .products-swiper .swiper-pagination-bullet {
              width: 8px;
              height: 8px;
              background: #d9d9d9;
              opacity: 1;
            }
            .products-swiper .swiper-pagination-bullet-active {
              background: #f73b30;
            }
          `}</style>
        </div>
      </FadeInSection>
      <FadeInSection
        delay={0.3}
        rootMargin="0px 0px"
        noSlide={true}
        id="customEPCProjects"
      >
        <div className="w-full bg-white lg:py-20 py-12 lg:px-6 px-4">
          <motion.div
            id="customEPCProjectsGrid"
            className="grid lg:grid-cols-3 grid-cols-1 gap-6 w-full max-w-[1440px] mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="flex flex-col bg-white group cursor-pointer">
              <div className="w-full mb-6 overflow-hidden flex items-center justify-center">
                <img
                  src={"customepc.png"}
                  alt={"Custom EPC Projects"}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-[20px] font-medium text-[#242021] mb-6 leading-[110%] pb-6 border-b border-[#32323233]">
                {t("home.customEPC.title")}
              </h3>
              <p className="text-[14px] text-[#323232] leading-[118%] max-w-[323px] w-full">
                {t("home.customEPC.description")}
              </p>
            </div>
          </motion.div>
        </div>
      </FadeInSection>
      <FadeInSection
        delay={0.3}
        rootMargin="0px 0px"
        noSlide={true}
        id="customerLogos"
      >
        <div className="w-full bg-white lg:py-20 py-12 lg:px-6 px-4 mt-16 mb-12">
          <div className="max-w-[1440px] mx-auto">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-32">
              <AnimatedTextPerWord
                text={t("home.customers.title")}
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
              id="installationStats"
              className="w-full text-center mt-[148px] mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <span className="font-bold text-black">50+</span> {t("home.customers.stats").replace("<bold>50+</bold> ", "")}
            </motion.div>
            <motion.div
              id="viewPortofolioButton"
              className="w-full flex justify-center items-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <Link to="/industries-use-cases">
                <button className="rounded-[4px] border border-[#F73B30] text-[#242021] font-alter font-medium h-[51px] px-[16px] flex items-center justify-center hover:bg-[#F73B30] hover:text-white transition-colors">
                  {t("home.customers.viewPortfolio")}
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection
        delay={0.3}
        rootMargin="0px 0px"
        noSlide={true}
        id="bannerStrength"
      >
        <div className="w-full lg:aspect-[1392/501] aspect-[16/9] overflow-hidden lg:px-4">
          <img
            src="/homework.png"
            className="w-full h-full object-cover object-center lg:rounded-[8px]"
          ></img>
        </div>
      </FadeInSection>
      <FadeInSection
        delay={0.3}
        rootMargin="0px 0px"
        noSlide={true}
        id="companyStrength"
      >
        <div
          className="w-full"
          style={{
            backgroundImage: isMobile
              ? "url('/bg-strength-mobile.png')"
              : "url('/bg-strength.png')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center bottom",
            backgroundSize: isMobile ? "auto 100%" : "100% auto",
          }}
        >
          <div
            id="products"
            className="w-full lg:pt-20 pt-12 lg:px-6 px-4 mt-16 "
          >
            <div className="max-w-[1440px] mx-auto">
              {/* Header Section */}
              <div className="flex justify-between items-center mb-32">
                <AnimatedTextPerWord
                  text={t("home.strength.title")}
                  className="lg:text-[64px] text-center text-[28px] font-bold text-[#242021] leading-[130%] w-full"
                  delay={0.3}
                  endColor="#242021"
                />
              </div>
            </div>
          </div>

          <motion.div
            id="strengthGrid"
            className="grid lg:grid-cols-4 grid-cols-2 lg:gap-x-14 gap-x-6 gap-y-10 w-full max-w-[1036px] mx-auto pb-[220px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {strength.map((item, index) => (
              <div key={"s" + index} className="flex flex-col px-4 lg:px-0">
                <div className="lg:text-[20px] text-[14px] text-[#242021] font-medium mb-6 lg:mb-12 leading-[120%]">
                  {item.title}
                </div>
                <div className="lg:text-[14px] text-[12px] text-[#242021] leading-[120%] max-w-[195px]">
                  {item.desc}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </FadeInSection>
    </div>
  );
};

export default Home;
