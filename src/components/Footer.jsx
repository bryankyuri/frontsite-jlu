import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { AppContext } from "../context/AppContext";
import { FadeInSection } from "./FadeInSection";
import AnimatedTextPerWord from "./AnimatedTextPerWord";

const Footer = ({ deviceType }) => {
  const { t } = useTranslation();
  const { openQuoteForm } = useContext(AppContext);
  
  return (
    <FadeInSection delay={0.3} rootMargin="0px 0px" noSlide={true}>
      <footer className=" bg-[#242021] text-white mt-0">
        <div className="w-full h-[calc(70vh)] lg:h-[calc(70vh-50px)] bg-[#242021] items-center justify-center flex flex-col ">
          <AnimatedTextPerWord
            text={t("footer.headline")}
            className="w-full text-center lg:text-[64px] text-[28px] leading-[120%] text-white font-bold mb-[80px]"
            delay={0.3}
            endColor="#FFFFFF"
          />
          <motion.button
            onClick={openQuoteForm}
            className="rounded-[4px] font-medium  lg:mt-[34px] bg-[#FED541] font-alter text-black h-[51px] w-[188px] flex items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {t("footer.requestQuote")}
          </motion.button>
        </div>
        <div className="w-full">
          {deviceType === "desktop" ? (
            <div className="flex justify-between items-end pb-[30px] pt-4 border-t border-[#EBE8E133] px-[24px]">
              <div className={"flex flex-col w-full"}>
                <img
                  src="/logoIcon.png"
                  className="w-[24px] h-[24px] mb-[59px]"
                />
                <div className="text-[#EBE8E180] font-medium text-[12px]">
                  {t("footer.copyright")}
                </div>
              </div>
              <div className="w-full flex justify-center">
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 mb-[59px] max-w-[323px]">
                  <Link
                    to="solutions-products"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.solutionsProducts")}
                  </Link>
                  <Link
                    to="industries-use-cases"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.industriesUseCases")}
                  </Link>
                  <Link
                    to="company"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.company")}
                  </Link>
                  <Link
                    to="contact-us"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.contactUs")}
                  </Link>
                  <Link
                    to="privacy-policy"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.privacyPolicy")}
                  </Link>
                </div>
              </div>
              <div className="w-full">
                <div className="w-[136px]"></div>
              </div>
            </div>
          ) : (
            <div className="pb-[92px] pt-4 border-t border-[#EBE8E133] px-[24px]">
              <div className={"flex flex-col"}>
                <img
                  src="/logoIcon.png"
                  className="w-[24px] h-[24px] mb-[59px]"
                />
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 mb-[59px]">
                  <Link
                    to="solutions-products"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.solutionsProducts")}
                  </Link>
                  <Link
                    to="industries-use-cases"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.industriesUseCases")}
                  </Link>
                  <Link
                    to="company"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.company")}
                  </Link>
                  <Link
                    to="contact-us"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.contactUs")}
                  </Link>
                  <Link
                    to="privacy-policy"
                    className="text-white text-[12px] font-medium"
                  >
                    {t("footer.privacyPolicy")}
                  </Link>
                </div>
                <div className="text-[#EBE8E180] font-medium text-[12px] w-full text-center">
                  {t("footer.copyright")}
                </div>
              </div>
            </div>
          )}
        </div>
      </footer>
    </FadeInSection>
  );
};

export default Footer;
