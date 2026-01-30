import React, { useState, useContext, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { useTranslation } from "react-i18next";
import styles from "../styles/Home.module.scss";
import { AppContext } from "../context/AppContext";
import { FadeInSection } from "../components/FadeInSection";
import { useGoogleAnalytics } from "../hooks/useGoogleAnalytics";
import "swiper/css";
import "swiper/css/pagination";

const IndustriesAndCases = () => {
  const { isMobile } = useContext(AppContext);
  const { t, i18n } = useTranslation();
  const [expandedId, setExpandedId] = useState(0);
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize basic Google Analytics page tracking
  useGoogleAnalytics();

  // Fetch projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/public/projects`);
        const data = await response.json();
        if (data.success && data.data) {
          setProjects(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <FadeInSection delay={0.3} rootMargin="0px 0px" noSlide={true}>
        <div className="w-full lg:pt-[140px] pt-[100px] pb-12 lg:pb-20 bg-white">
          <div className="max-w-[1440px] mx-auto lg:px-6 px-4">
            <h1 className="lg:text-[64px] text-[28px] font-bold text-[#242021] text-center mb-6 leading-[130%]">
              {t('industries.banner.title')}
            </h1>
            <p className="text-[14px] text-[#323232] text-center max-w-[566px] mx-auto leading-[118%]">
              {t('industries.banner.description')}
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* Projects List */}
      <FadeInSection delay={0.3} rootMargin="0px 0px" noSlide={true}>
        <div className="w-full bg-white lg:pb-20 pb-12 lg:px-6 px-4">
          <div className="max-w-[1440px] mx-auto">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-[14px] text-[#323232]">Loading projects...</p>
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-[14px] text-[#323232]">No projects available at the moment.</p>
              </div>
            ) : (
              <div className="space-y-0">
                {projects.map((project, index) => (
              <div
                key={project.id}
                className={`border-t border-[#EBE8E1] ${
                  index === projects.length - 1 ? "border-b" : ""
                }`}
              >
                {/* Project Header - Desktop */}
                {!isMobile && (
                  <div
                    className="py-6 flex justify-between items-start cursor-pointer  transition-colors px-6 "
                    onClick={() => toggleExpand(project.id)}
                  >
                    <div className="flex-l w-full ">
                      <h3 className="text-[16px] font-bold text-[#242021] mb-2 leading-[120%] pr-4">
                        {project.title}
                      </h3>
                      {project.location && (
                        <p className="text-[12px] text-[#242021] leading-[118%]">
                          {project.location}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 ml-4">
                      <span className="text-[14px] font-bold text-[#242021]">
                        {project.year}
                      </span>
                      <button
                        className={`text-[14px] font-medium transition-colors w-[40px] ${
                          expandedId === project.id
                            ? "text-[#A99F86]"
                            : "text-[#F73B30]"
                        }`}
                      >
                        {expandedId === project.id
                          ? "Hide"
                          : "Show"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Project Header - Mobile */}
                {isMobile && (
                  <div
                    className="py-6 cursor-pointer"
                    onClick={() => toggleExpand(project.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="text-[14px] font-bold text-[#242021] mb-2 leading-[120%] pr-4">
                          {project.title}
                        </h3>
                        {project.location && (
                          <p className="text-[12px] text-[#242021] leading-[118%] mb-2">
                            {project.location}
                          </p>
                        )}
                        <span className="text-[14px] font-bold text-[#242021]">
                          {project.year}
                        </span>
                      </div>
                      <button
                        className={`text-[14px] font-medium transition-colors ${
                          expandedId === project.id
                            ? "text-[#323232]"
                            : "text-[#F73B30]"
                        }`}
                      >
                        {expandedId === project.id
                          ? "Hide"
                          : "Show"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Expanded Content - Desktop */}
                {!isMobile && (
                  <AnimatePresence>
                    {expandedId === project.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-8">
                          <div className="flex gap-8 lg:gap-x-[125px]">
                            <div className="flex lg:min-w-[309px] lg:w-[309px] w-full">
                              {project.description && (
                                <p className="text-[12px] text-[#00000080] leading-[118%] max-w-[566px]">
                                  {project.description}
                                </p>
                              )}
                            </div>
                            {project.images && (
                              <Swiper
                                modules={[Pagination]}
                                spaceBetween={12}
                                slidesPerView={2.5}
                                pagination={{
                                  clickable: true,
                                  bulletClass: "swiper-pagination-bullet",
                                  bulletActiveClass:
                                    "swiper-pagination-bullet-active",
                                }}
                                className="project-images-swiper-mobile"
                              >
                                {project.images.map((image, idx) => (
                                  <SwiperSlide key={idx}>
                                    <div className="w-full aspect-[4/3] bg-[#EBE8E1] rounded-[8px] overflow-hidden">
                                      <img
                                        src={image}
                                        alt={`${project.title} - Image ${
                                          idx + 1
                                        }`}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  </SwiperSlide>
                                ))}
                              </Swiper>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* Expanded Content - Mobile */}
                {isMobile && (
                  <AnimatePresence>
                    {expandedId === project.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8">
                          {project.description && (
                            <p className="text-[12px] text-[#00000080] mb-8 leading-[118%]">
                              {project.description}
                            </p>
                          )}
                          {project.images && (
                            <Swiper
                              modules={[Pagination]}
                              spaceBetween={12}
                              slidesPerView={1.5}
                              pagination={{
                                clickable: true,
                                bulletClass: "swiper-pagination-bullet",
                                bulletActiveClass:
                                  "swiper-pagination-bullet-active",
                              }}
                              className="project-images-swiper-mobile"
                            >
                              {project.images.map((image, idx) => (
                                <SwiperSlide key={idx}>
                                  <div className="w-full aspect-[4/3] bg-[#EBE8E1] rounded-[8px] overflow-hidden">
                                    <img
                                      src={image}
                                      alt={`${project.title} - Image ${
                                        idx + 1
                                      }`}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                </SwiperSlide>
                              ))}
                            </Swiper>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
              </div>
            )}
          </div>
        </div>
      </FadeInSection>

      <style jsx>{`
        .project-images-swiper {
          padding-bottom: 40px;
        }
        .project-images-swiper .swiper-pagination {
          bottom: 0;
        }
        .project-images-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #d9d9d9;
          opacity: 1;
        }
        .project-images-swiper .swiper-pagination-bullet-active {
          background: #f73b30;
        }
        .project-images-swiper-mobile {
          padding-bottom: 40px;
        }
        .project-images-swiper-mobile .swiper-pagination {
          bottom: 0;
        }
        .project-images-swiper-mobile .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #d9d9d9;
          opacity: 1;
        }
        .project-images-swiper-mobile .swiper-pagination-bullet-active {
          background: #f73b30;
        }
      `}</style>
    </div>
  );
};

export default IndustriesAndCases;
