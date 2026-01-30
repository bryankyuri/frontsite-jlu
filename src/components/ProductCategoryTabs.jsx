import React, { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Listbox } from '@headlessui/react';
import { AppContext } from '../context/AppContext';

const ProductCategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  const { isMobile } = useContext(AppContext);
  const { t } = useTranslation();

  if (!categories || categories.length === 0) {
    return null;
  }

  const selectedCategory = categories.find(cat => cat.id === activeCategory);

  return (
    <div className="w-full">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {isMobile ? (
          // Mobile: Dropdown
          <div className="py-4">
            <Listbox value={activeCategory} onChange={onCategoryChange}>
              <div className="relative">
                <Listbox.Button className="w-full bg-[#242021] rounded-[12px] px-4 py-4 text-left">
                  <span className="block text-[12px] text-white/60 mb-1">Select Category</span>
                  <div className="flex items-center justify-between">
                    <span className="block text-[16px] font-medium text-white leading-[140%]">
                      {t(`products.categories.${selectedCategory?.id}.name`)}
                    </span>
                    <svg 
                      className="w-6 h-6 text-white flex-shrink-0 ml-2" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <polyline points="6 9 12 15 18 9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </Listbox.Button>
                
                <Listbox.Options className="absolute z-50 mt-2 w-full bg-white border border-[#E5E5E5] rounded-[12px] shadow-lg max-h-60 overflow-auto py-2">
                  {categories.map((category) => (
                    <Listbox.Option
                      key={category.id}
                      value={category.id}
                      className={({ active }) =>
                        `cursor-pointer select-none px-4 py-3 ${
                          active ? 'bg-[#F73B30]/10' : ''
                        }`
                      }
                    >
                      {({ selected }) => (
                        <span className={`block text-[14px] leading-[140%] ${selected ? 'font-semibold text-[#F73B30]' : 'font-normal text-[#242021]'}`}>
                          {t(`products.categories.${category.id}.name`)}
                        </span>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </div>
            </Listbox>
          </div>
        ) : (
          // Desktop: Horizontal tabs with underline
          <div className="flex items-stretch pb-0">
            {categories.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className="flex flex-col items-start relative text-left pb-4 group flex-1 border-b-[1px] border-t-[1px] border-r-[1px] last:border-r-0 transition-colors pl-6 first:pl-0"
                >
                  <div  className={`
                    text-[20px] font-medium leading-[140%] whitespace-nowrap mt-4 pr-6
                    ${isActive ? 'text-[#242021]' : 'text-[#666666] group-hover:text-[#242021]'}
                  `}>
                    {t(`products.categories.${category.id}.name`)}
                  </div>
                  <p className={`pr-6 text-[13px] mt-4 
                    ${isActive ? 'text-[#999999]' : 'text-[#CCCCCC]'}
                  `}>
                    {t(`products.categories.${category.id}.description`)}
                  </p>
                  {/* Bottom border */}
                  <div className={`
                    absolute bottom-0 left-0 right-0 h-[3px] transition-colors
                    ${isActive ? 'bg-[#242021]' : 'bg-transparent'}
                  `} />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCategoryTabs;
