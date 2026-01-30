import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";

const Contact = () => {
  const { t } = useTranslation();
  const { isMobile, openQuoteForm } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-[#EBE8E1] pt-[80px]">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-[48px] lg:text-[64px] font-bold text-[#242021] leading-[120%] mb-6">
            {t("contact.title")}
          </h1>
        </motion.div>
      </section>

      {/* Contact Information */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-12"
          >
            {/* Head Office */}
            <div className="border-b border-[#242021]/20 pb-8">
              <h2 className="text-[20px] font-semibold text-[#242021] mb-4">
                {t("contact.headOffice.title")}
              </h2>
              <p className="text-[16px] text-[#242021] leading-[150%]">
                {t("contact.headOffice.address")}
              </p>
            </div>

            {/* Email Addresses */}
            <div className="border-b border-[#242021]/20 pb-8 space-y-6">
              <div>
                <h3 className="text-[16px] font-semibold text-[#242021] mb-2">
                  {t("contact.email.general.title")}
                </h3>
                <a
                  href="mailto:hello@jasalaksautama.co.id"
                  className="text-[16px] text-[#242021] hover:text-[#F73B30] transition-colors"
                >
                  hello@jasalaksautama.co.id
                </a>
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-[#242021] mb-2">
                  {t("contact.email.projects.title")}
                </h3>
                <a
                  href="mailto:projects@jasalaksautama.co.id"
                  className="text-[16px] text-[#242021] hover:text-[#F73B30] transition-colors"
                >
                  projects@jasalaksautama.co.id
                </a>
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-[#242021] mb-2">
                  {t("contact.email.support.title")}
                </h3>
                <a
                  href="mailto:support@jasalaksautama.co.id"
                  className="text-[16px] text-[#242021] hover:text-[#F73B30] transition-colors"
                >
                  support@jasalaksautama.co.id
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="border-b border-[#242021]/20 pb-8">
              <h2 className="text-[20px] font-semibold text-[#242021] mb-4">
                {t("contact.phone.title")}
              </h2>
              <div className="space-y-2">
                <a
                  href="tel:+6282122032353"
                  className="block text-[16px] text-[#242021] hover:text-[#F73B30] transition-colors"
                >
                  (+62) 821-2203-2353
                </a>
                <a
                  href="tel:+6281219728890"
                  className="block text-[16px] text-[#242021] hover:text-[#F73B30] transition-colors"
                >
                  (+62) 812-1972-8890
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="pb-8">
              <h2 className="text-[20px] font-semibold text-[#242021] mb-4">
                {t("contact.businessHours.title")}
              </h2>
              <p className="text-[16px] text-[#242021]">
                {t("contact.businessHours.hours")}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
