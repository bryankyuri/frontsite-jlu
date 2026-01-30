import React, { useContext } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { FadeInSection } from "./FadeInSection";
import AnimatedTextPerWord from "./AnimatedTextPerWord";
import { AppContext } from "../context/AppContext";

const WorkflowSection = ({ steps }) => {
  const { t } = useTranslation();
  const { isMobile } = useContext(AppContext);

  if (!steps || steps.length === 0) {
    return null;
  }

  return (
    <FadeInSection delay={0.3}>
      <section className="w-full lg:py-12 py-6 bg-white">
        {isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full aspect-[16/9] lg:aspect-[21/9] bg-[#EBE8E1] overflow-hidden mb-12"
          >
            <img
              src="/industry-banner.png"
              alt="Workshop and Engineering Facility"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        )}
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 lg:mt-24">
          {/* Section Title */}
          <div className="mb-4 lg:mb-16 flex justify-between items-start">
            <AnimatedTextPerWord
              text={t("products.workflow.title")}
              className="text-[28px] lg:text-[48px] font-bold text-[#242021] leading-[120%] mb-6 max-w-[750px]"
              delay={isMobile ?0.6 : 0.3}
              endColor="#242021"
            />
            {!isMobile && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: isMobile ? 0.9 : 0.6 }}
                className="font-mediumtext-[14px] lg:text-[20px] text-[#242021] max-w-[424px]"
              >
                {t("products.workflow.subtitle")}
              </motion.div>
            )}
          </div>

          {/* Workflow Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 mb-12 lg:mb-8">
            {steps.map((step, index) => {
              const delays = !isMobile ? [0.9, 1.2, 1.5, 1.8] : [0.6, 0.9, 1.2, 1.5];
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: delays[index] }}
                  className="py-2 lg:py-2 relative"
                >
                  {/* Step Content */}
                  <div className="relative z-10">
                    <h3 className="text-[16px] lg:text-[20px] font-bold text-[#242021] leading-[120%] mb-3">
                      {step.id}. {step.title}
                    </h3>
                    <p className="text-[14px] text-[#323232] ">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Workshop Image */}
        </div>
      </section>
    </FadeInSection>
  );
};

export default WorkflowSection;
