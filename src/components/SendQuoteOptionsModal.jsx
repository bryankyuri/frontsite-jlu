import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMail } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

const SendQuoteOptionsModal = ({
  isOpen,
  onClose,
  formData,
  selectedProducts,
  targetEmail = "projects@jasalaksautama.co.id",
  targetWhatsApp = "6282117838346",
  onSendComplete,
}) => {
  const handleSendEmail = () => {
    const subject = `Quote Request - ${formData.fullName} (${formData.companyName})`;
    
    const productList = selectedProducts
      .slice(0, 5)
      .map(p => `• ${p.name}`)
      .join('\n');
    
    const body = `Quote Request Details
=====================

Contact Information:
- Name: ${formData.fullName}
- Company: ${formData.companyName}
- Email: ${formData.email}
- Phone: ${formData.phoneNumber}
- Job Role: ${formData.jobRole}

Selected Products:
${productList}

---
Sent from JLU Website`;
    
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoUrl;
    onSendComplete();
  };

  const handleSendWhatsApp = () => {
    const productList = selectedProducts
      .slice(0, 5)
      .map(p => `• ${p.name}`)
      .join('\n');
    
    const message = `*Quote Request*

*Contact Information:*
Name: ${formData.fullName}
Company: ${formData.companyName}
Email: ${formData.email}
Phone: ${formData.phoneNumber}
Job Role: ${formData.jobRole}

*Selected Products:*
${productList}`;
    
    const encodedMessage = encodeURIComponent(message);
    
    // wa.me works on both mobile (opens app) and desktop (opens web)
    window.open(`https://wa.me/${targetWhatsApp}?text=${encodedMessage}`, '_blank');
    onSendComplete();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[10000] flex items-center justify-center p-4"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[10001] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-[#242021] rounded-[12px] w-full max-w-[480px] shadow-2xl pointer-events-auto">
              {/* Header */}
              <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-[18px] font-bold text-white">
                  Send Your Quote Request
                </h3>
                <button
                  onClick={onClose}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 6L18 18M18 6L6 18"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="px-6 py-6">
                {/* Selected Products */}
                {selectedProducts.length > 0 && (
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="14"
                          height="14"
                          rx="2"
                          stroke="#F5C842"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M7 10L9 12L13 8"
                          stroke="#F5C842"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <p className="text-[14px] font-medium text-white">
                        Selected Products ({selectedProducts.slice(0, 5).length})
                      </p>
                    </div>
                    <div className="space-y-1.5 pl-7">
                      {selectedProducts.slice(0, 5).map((product) => (
                        <p
                          key={product.id}
                          className="text-[13px] text-white/70"
                        >
                          • {product.name}
                        </p>
                      ))}
                      {selectedProducts.length > 5 && (
                        <p className="text-[13px] text-white/50 italic">
                          +{selectedProducts.length - 5} more product
                          {selectedProducts.length - 5 > 1 ? 's' : ''}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Contact Information */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="10"
                        cy="7"
                        r="3"
                        stroke="#F5C842"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M4 17C4 14.2386 6.68629 12 10 12C13.3137 12 16 14.2386 16 17"
                        stroke="#F5C842"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <p className="text-[14px] font-medium text-white">
                      Your Information
                    </p>
                  </div>
                  <div className="space-y-1.5 pl-7">
                    <p className="text-[13px] text-white/70">
                      <span className="text-white/50">Name:</span>{" "}
                      {formData.fullName}
                    </p>
                    <p className="text-[13px] text-white/70">
                      <span className="text-white/50">Company:</span>{" "}
                      {formData.companyName}
                    </p>
                    <p className="text-[13px] text-white/70">
                      <span className="text-white/50">Email:</span>{" "}
                      {formData.email}
                    </p>
                    <p className="text-[13px] text-white/70">
                      <span className="text-white/50">Phone:</span>{" "}
                      {formData.phoneNumber}
                    </p>
                    <p className="text-[13px] text-white/70">
                      <span className="text-white/50">Role:</span>{" "}
                      {formData.jobRole}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 my-6"></div>

                {/* Send Options */}
                <div>
                  <p className="text-[14px] text-white/70 mb-4">
                    Choose how to send:
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {/* Email Button */}
                    <button
                      onClick={handleSendEmail}
                      className="flex flex-col items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-[8px] p-4 transition-all group"
                    >
                      <HiMail className="w-8 h-8 text-[#F5C842]" />
                      <span className="text-[14px] font-medium text-white group-hover:text-[#F5C842] transition-colors">
                        Email
                      </span>
                    </button>

                    {/* WhatsApp Button */}
                    <button
                      onClick={handleSendWhatsApp}
                      className="flex flex-col items-center gap-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 rounded-[8px] p-4 transition-all group"
                    >
                      <FaWhatsapp className="w-8 h-8 text-[#25D366]" />
                      <span className="text-[14px] font-medium text-[#25D366] group-hover:text-[#25D366]/80 transition-colors">
                        WhatsApp
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SendQuoteOptionsModal;
