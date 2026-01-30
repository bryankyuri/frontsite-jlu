import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Pagination } from "swiper/modules";
import { AppContext } from '../context/AppContext';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/pagination";

const ProductViewer = ({ product }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const { isMobile } = useContext(AppContext);
  const [isSpecExpanded, setIsSpecExpanded] = useState(false);

  if (!product) {
    return (
      <div className="w-full lg:w-[70%] flex items-center justify-center py-20">
        <p className="text-[16px] text-[#00000080]">
          Select a product to view details
        </p>
      </div>
    );
  }

  return (
    <motion.div
      key={product.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      {/* Main Image Swiper */}
      <div className="mb-4 bg-[#EBE8E1]">
        <Swiper
          modules={[Navigation, Thumbs]}
          navigation
          thumbs={{
            swiper:
              thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          spaceBetween={10}
          className="product-main-swiper rounded-[8px]"
        >
          {product.images.map((image, idx) => (
            <SwiperSlide key={idx}>
              <div className="w-full aspect-square rounded-[8px] overflow-hidden flex items-start justify-center p-8 lg:p-12">
                <img
                  src={image}
                  alt={`${product.name} - ${idx + 1}`}
                  loading="lazy"
                  className="w-[calc(100%_-_50px)] h-[calc(100%_-_50px)] lg:w-[calc(100%_-_100px)] lg:h-[calc(100%_-_100px)] object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Thumbnail Navigation Swiper */}
      <div className="lg:mt-[-15%] mt-[-30%]">
        <Swiper
          modules={[Thumbs]}
          onSwiper={setThumbsSwiper}
          spaceBetween={12}
          slidesPerView={4}
          watchSlidesProgress
          breakpoints={{
            320: { slidesPerView: 4, spaceBetween: 8 },
            640: { slidesPerView: 4, spaceBetween: 12 },
          }}
          className="product-thumbs-swiper lg:w-1/3 w-[80%]"
        >
          {product.images.map((image, idx) => (
            <SwiperSlide key={idx}>
              <div className="w-[100%] aspect-square bg-[#EBE8E1] rounded-[8px] overflow-hidden cursor-pointer border-[1px] border-[#A99F86] hover:border-[#F73B30] transition-colors flex items-center justify-center p-2">
                <img
                  src={image}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Product Description - Mobile Only */}
      {isMobile && (
        <div className="mt-8 space-y-4">
          
          <div>
            <h3 className="text-[12px] font-semibold text-[#242021] mb-2">Capacity</h3>
            <p className="text-[12px] text-[#666666] leading-[160%]">
              {product.capacity}
            </p>
          </div>
          
          {product.detailSpecs && (
            <div>
              <h3 className="text-[12px] font-semibold text-[#242021] mb-2">Detail Specification</h3>
              <p className="text-[12px] text-[#666666] leading-[160%] mb-2">
                {isSpecExpanded 
                  ? product.detailSpecs 
                  : `${product.detailSpecs.substring(0, 100)}...`
                }
              </p>
              <button 
                onClick={() => setIsSpecExpanded(!isSpecExpanded)}
                className="text-[12px] text-[#F73B30] font-medium hover:underline"
              >
                {isSpecExpanded ? 'Show less' : 'Read more'}
              </button>
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        .product-thumbs-swiper .swiper-slide-thumb-active > div {
          border-color: #f73b30 !important;
        }

        .product-main-swiper .swiper-button-next,
        .product-main-swiper .swiper-button-prev {
          color: #f73b30;
          background: rgba(255, 255, 255, 0.9);
          width: 24px;
          height: 24px;
          border-radius: 50%;
        }

        .product-main-swiper .swiper-button-next:after,
        .product-main-swiper .swiper-button-prev:after {
          font-size: 10px;
          font-weight: bold;
        }

        .product-main-swiper .swiper-pagination {
          bottom: 10px;
        }

        .product-main-swiper .swiper-pagination-bullet {
          background: #d9d9d9;
          opacity: 1;
        }

        .product-main-swiper .swiper-pagination-bullet-active {
          background: #f73b30;
        }
      `}</style>
    </motion.div>
  );
};

export default ProductViewer;
