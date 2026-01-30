import React, { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { FadeInSection } from './FadeInSection';
import AnimatedTextPerWord from './AnimatedTextPerWord';
import { AppContext } from '../context/AppContext';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const IndustriesSection = ({ industries }) => {
  const { isMobile } = useContext(AppContext);
  const { t } = useTranslation();

  if (!industries || industries.length === 0) {
    return null;
  }

  return (
    <FadeInSection delay={0.3}>
      <section className="w-full py-12 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {/* Section Title */}
          <div className="mb-8 lg:mb-12">
            <AnimatedTextPerWord
              text={t('products.industries.title')}
              className="text-[28px] lg:text-[48px] font-bold text-[#242021] leading-[120%]"
              delay={0.3}
              endColor="#242021"
            />
          </div>

          {/* Swiper Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {isMobile ? (
              // Mobile Swiper
              <Swiper
                modules={[Pagination]}
                spaceBetween={12}
                slidesPerView={1.5}
                pagination={{
                  clickable: true,
                  bulletClass: "swiper-pagination-bullet",
                  bulletActiveClass: "swiper-pagination-bullet-active",
                }}
                breakpoints={{
                  480: { slidesPerView: 2, spaceBetween: 16 },
                }}
                className="industries-swiper-mobile"
              >
                {industries.map((industry) => (
                  <SwiperSlide key={industry.id}>
                    <motion.div 
                      className="flex flex-col"
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-full aspect-[4/3] bg-[#EBE8E1] rounded-[8px] overflow-hidden mb-3">
                        <img 
                          src={industry.image} 
                          alt={industry.name} 
                          className="w-full h-full object-cover transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <p className="text-[14px] font-medium text-[#242021] text-center">
                        {industry.name}
                      </p>
                    </motion.div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              // Desktop Swiper
              <Swiper
                modules={[Pagination]}
                spaceBetween={24}
                slidesPerView={4}
                pagination={{
                  clickable: true,
                  bulletClass: "swiper-pagination-bullet",
                  bulletActiveClass: "swiper-pagination-bullet-active",
                }}
                breakpoints={{
                  1024: { slidesPerView: 4, spaceBetween: 24 },
                  768: { slidesPerView: 3, spaceBetween: 16 },
                  640: { slidesPerView: 2, spaceBetween: 12 },
                }}
                className="industries-swiper"
              >
                {industries.map((industry) => (
                  <SwiperSlide key={industry.id}>
                    <motion.div 
                      className="flex flex-col"
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-full aspect-[4/3] bg-[#EBE8E1] rounded-[8px] overflow-hidden mb-4">
                        <img 
                          src={industry.image} 
                          alt={industry.name} 
                          className="w-full h-full object-cover transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <p className="text-[16px] font-medium text-[#242021] text-center">
                        {industry.name}
                      </p>
                    </motion.div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </motion.div>
        </div>

        <style jsx>{`
          .industries-swiper,
          .industries-swiper-mobile {
            padding-bottom: 50px;
          }

          .industries-swiper .swiper-pagination,
          .industries-swiper-mobile .swiper-pagination {
            bottom: 0;
          }

          .industries-swiper .swiper-pagination-bullet,
          .industries-swiper-mobile .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
            background: #D9D9D9;
            opacity: 1;
          }

          .industries-swiper .swiper-pagination-bullet-active,
          .industries-swiper-mobile .swiper-pagination-bullet-active {
            background: #F73B30;
          }

          .industries-swiper .swiper-button-next,
          .industries-swiper .swiper-button-prev {
            color: #F73B30;
            background: rgba(255, 255, 255, 0.9);
            width: 40px;
            height: 40px;
            border-radius: 50%;
          }

          .industries-swiper .swiper-button-next:after,
          .industries-swiper .swiper-button-prev:after {
            font-size: 16px;
            font-weight: bold;
          }
        `}</style>
      </section>
    </FadeInSection>
  );
};

export default IndustriesSection;
