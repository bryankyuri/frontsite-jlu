import React, { useState, useContext, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { AppContext } from "../context/AppContext";
import { FadeInSection } from "../components/FadeInSection";
import { useServiceGroups } from "../hooks/useServicesData";
import Footer from "../components/Footer";
import { useGoogleAnalytics } from "../hooks/useGoogleAnalytics";

const Services = () => {
  const { isMobile } = useContext(AppContext);
  const { t } = useTranslation();
  const [activeGroupId, setActiveGroupId] = useState(null);
  const [expandedItemId, setExpandedItemId] = useState(null);

  useGoogleAnalytics();

  // Fetch service groups using react-query hook
  const { data: serviceGroups = [], isLoading, error } = useServiceGroups();

  // Set first group and first item as active by default when data loads
  useEffect(() => {
    if (serviceGroups.length > 0 && activeGroupId === null) {
      setActiveGroupId(serviceGroups[0].id);
      // Auto-open the first item in the first group
      if (serviceGroups[0].items && serviceGroups[0].items.length > 0) {
        setExpandedItemId(serviceGroups[0].items[0].id);
      }
    }
  }, [serviceGroups, activeGroupId]);

  const selectGroup = (groupId) => {
    // Prevent closing the currently active group (ensure at least one is open)
    if (activeGroupId === groupId) {
      return;
    }
    
    setActiveGroupId(groupId);
    
    // Auto-open the first item in the newly selected group
    const newGroup = serviceGroups.find(g => g.id === groupId);
    if (newGroup && newGroup.items && newGroup.items.length > 0) {
      setExpandedItemId(newGroup.items[0].id);
    } else {
      setExpandedItemId(null);
    }
  };

  const toggleItem = (itemId, event) => {
    console.log('toggleItem called', { itemId, expandedItemId, hasEvent: !!event });
    
    // If clicking the currently expanded item, prevent closing it (ensure at least one is open)
    if (expandedItemId === itemId) {
      console.log('Same item clicked, returning');
      return;
    }
    
    // Close other accordions and open the clicked one
    setExpandedItemId(itemId);
    console.log('Setting expanded item to:', itemId);

    // Scroll to the accordion title after animation completes
    if (event && event.currentTarget) {
      // Capture the element reference before setTimeout (React reuses synthetic events)
      const element = event.currentTarget;
      console.log('Element captured:', element);
      
      // Wait for accordion animation to complete (300ms animation + 50ms buffer)
      setTimeout(() => {
        const yOffset = -100; // Offset for fixed header
        const rect = element.getBoundingClientRect();
        const y = rect.top + window.pageYOffset + yOffset;
        console.log('Scrolling to position:', { 
          rectTop: rect.top, 
          pageYOffset: window.pageYOffset, 
          yOffset, 
          finalY: y 
        });
        window.scrollTo({ top: y, behavior: 'smooth' });
      }, 350);
    } else {
      console.log('No event or currentTarget found');
    }
  };

  // Get active group data
  const activeGroup = serviceGroups.find((g) => g.id === activeGroupId);

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <FadeInSection delay={0.3} rootMargin="0px 0px" noSlide={true}>
        <div className="w-full lg:pt-[140px] pt-[100px] pb-12 lg:pb-16 bg-white">
          <div className="max-w-[1440px] mx-auto lg:px-6 px-4">
            <h1 className="lg:text-[64px] text-[28px] font-bold text-[#242021] text-center mb-6 leading-[130%]">
              {t('services.banner.title', 'Our Services')}
            </h1>
            <p className="text-[14px] text-[#323232] text-center max-w-[700px] mx-auto leading-[150%]">
              {t('services.banner.description', 'Discover our comprehensive range of services designed to support your operations from start to finish.')}
            </p>
          </div>
        </div>
      </FadeInSection>

      {/* Services Content */}
      <FadeInSection delay={0.3} rootMargin="0px 0px" noSlide={true}>
        <div className="w-full bg-white lg:pb-20 pb-12">
          <div className="max-w-[1440px] mx-auto lg:px-6 px-4">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-[14px] text-[#323232]">Loading services...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-[14px] text-[#F73B30]">Failed to load services. Please try again later.</p>
              </div>
            ) : serviceGroups.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-[14px] text-[#323232]">No services available at the moment.</p>
              </div>
            ) : (
              <>
                {/* Desktop Layout - Side by Side */}
                {!isMobile ? (
                  <div className="flex gap-12">
                    {/* Left Side - Service Items */}
                    <div className="flex-1">
                      {activeGroup && activeGroup.items.length > 0 ? (
                        <div className="divide-y divide-[#EBE8E1]">
                          {activeGroup.items.map((item, index) => (
                            <div key={item.id} className="border-b border-[#EBE8E1]">
                              {/* Item Header */}
                              <div
                                className="py-5 flex items-start cursor-pointer group"
                                onClick={(e) => toggleItem(item.id, e)}
                              >
                                  <span className="text-[14px] text-[#A99F86] font-medium mr-4 mt-0.5">
                                    {String(index + 1).padStart(2, "0")}
                                  </span>
                                  <h3 className="text-[18px] lg:text-[20px] font-bold text-[#242021] leading-[130%] flex-1">
                                    {item.title}
                                  </h3>
                                  <span className="text-[20px] text-[#242021] ml-4 flex-shrink-0">
                                    {expandedItemId === item.id ? "−" : "+"}
                                  </span>
                                </div>

                              {/* Item Content (Description) */}
                              <AnimatePresence>
                                {expandedItemId === item.id && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pl-10 pb-6">
                                      <div
                                        className="text-[14px] text-[#323232] leading-[170%] prose prose-sm max-w-none"
                                        dangerouslySetInnerHTML={{ __html: item.description }}
                                      />
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[14px] text-[#666] py-4">
                          No services in this group yet.
                        </p>
                      )}
                    </div>

                    {/* Right Side - Group Names */}
                    <div className="w-[280px] flex-shrink-0">
                      <div className="flex flex-col">
                        {serviceGroups.map((group) => (
                          <button
                            key={group.id}
                            onClick={() => selectGroup(group.id)}
                            className={`text-left px-4 py-3 text-[14px] font-medium border-l-[3px] transition-all ${
                              activeGroupId === group.id
                                ? "bg-[#242021] text-white border-[#242021]"
                                : "bg-white text-[#242021] border-[#EBE8E1] hover:bg-[#F9F8F5]"
                            }`}
                          >
                            {group.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Mobile Layout - Dropdown + Accordion */
                  <div>
                    {/* Service Group Dropdown */}
                    <div className="mb-6">
                      <select
                        value={activeGroupId || ''}
                        onChange={(e) => selectGroup(Number(e.target.value))}
                        className="w-full px-4 py-3 text-[14px] font-medium border border-[#EBE8E1] rounded-md focus:outline-none focus:border-[#242021] bg-white text-[#242021]"
                      >
                        {serviceGroups.map((group) => (
                          <option key={group.id} value={group.id}>
                            {group.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Service Items Accordion */}
                    {activeGroup && activeGroup.items.length > 0 ? (
                      <div className="divide-y divide-[#EBE8E1] border-t border-b border-[#EBE8E1]">
                        {activeGroup.items.map((item, index) => (
                          <div key={item.id}>
                            {/* Item Header */}
                            <div
                              className="py-4 flex items-start cursor-pointer"
                              onClick={(e) => toggleItem(item.id, e)}
                            >
                                <span className="text-[12px] text-[#A99F86] font-medium mr-3">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <h4 className="text-[14px] font-bold text-[#242021] leading-[130%] flex-1">
                                  {item.title}
                                </h4>
                                <span className="text-[16px] text-[#242021] ml-2">
                                  {expandedItemId === item.id ? "−" : "+"}
                                </span>
                              </div>

                            {/* Item Content */}
                            <AnimatePresence>
                              {expandedItemId === item.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="pl-8 pb-4">
                                    <div
                                      className="text-[14px] text-[#323232] leading-[160%] prose prose-sm max-w-none"
                                      dangerouslySetInnerHTML={{ __html: item.description }}
                                    />
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[14px] text-[#666] py-4 text-center">
                        No services in this group yet.
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </FadeInSection>
    </div>
  );
};

export default Services;
