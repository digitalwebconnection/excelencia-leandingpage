import React, { useState } from "react";
import { X, ArrowRight, User, Mail, Phone, GraduationCap } from "lucide-react";

interface PopupFormProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const PopupForm = ({ open, setOpen }: PopupFormProps) => {
  const [selectedQualification, setSelectedQualification] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center p-4">
      {/* OVERLAY - with glassmorphism */}
      <div
        className="absolute inset-0 bg-[#0a0a0a]/70 backdrop-blur-sm transition-opacity duration-500"
        onClick={() => setOpen(false)}
      ></div>

      {/* FORM BOX - with subtle border and refined shadow */}
      <div className="relative bg-white w-full max-w-xl rounded-xl shadow-2xl p-8 md:p-12 z-50 border border-gray-100 transform transition-all duration-300 scale-100 opacity-100">
        
        {/* CLOSE BUTTON - Animated on hover */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-5 right-5 p-2 bg-gray-50 rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 hover:rotate-180 transition-all duration-300"
        >
          <X size={20} />
        </button>

        {/* HEADER AREA */}
        <div className="flex flex-col items-center text-center mb-5">
          <img
            src="https://customer-assets.emergentagent.com/job_e770a1ec-4c91-485d-8188-c81f01f34c9a/artifacts/lg4v696p_image.png"
            alt="Excelencia Logo"
            className="h-25 w-auto mb-2 "
          />
          <h2 className="text-3xl md:text-4xl font-extralight text-gray-950 tracking-tight leading-tight">
            Reserve Your Free Spot <span className="font-medium text-gold">Masterclass</span>
          </h2>
          <p className="text-sm text-gray-500 max-w-lg mt-3 font-light leading-relaxed">
            Please provide your details below to finalize your complimentary registration for the upcoming session.
          </p>
        </div>

        {/* FORM - Underline inputs for cleaner look */}
        <form className="space-y-8">
          
          {/* Full Name */}
          <div className="relative group">
            <User className="absolute left-0 bottom-3 text-gray-900 group-hover:text-gold   transition-colors" size={20} />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-transparent border-b border-gray-900 rounded-none pl-9 pr-4 py-3 text-gray-900 font-light placeholder:text-gray-900 focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          {/* Email */}
          <div className="relative group">
            <Mail className="absolute left-0 bottom-3 text-gray-900 group-hover:text-gold transition-colors" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-gray-900 rounded-none pl-9 pr-4 py-3 text-gray-900 font-light placeholder:text-gray-900 focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          {/* Row for Phone and Qualification */}
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-8">
            {/* Phone */}
            <div className="relative group">
              <Phone className="absolute left-0 bottom-3 text-gray-900 group-hover:text-gold transition-colors" size={18} />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-transparent border-b border-gray-900 rounded-none pl-9 pr-4 py-3 text-gray-900 font-light placeholder:text-gray-900 focus:outline-none focus:border-goldtransition-colors"
              />
            </div>

            {/* Qualification - Custom Styled Select */}
            <div className="relative group">
              <GraduationCap className="absolute left-0 bottom-3 text-gray-900 group-hover:text-gold transition-colors z-10" size={20} />
              <select 
                value={selectedQualification}
                onChange={(e) => setSelectedQualification(e.target.value)}
                className={`w-full bg-transparent border-b border-gray-900 rounded-none pl-9 pr-8 py-3 font-light focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer ${selectedQualification ? 'text-gray-900' : 'text-gray-900'}`}
              >
                <option value="" disabled className="text-gray-900">Higher Qualification</option>
                <option value="12th Pass">12th Pass</option>
                <option value="Diploma">Diploma</option>
                <option value="Bachelor's Degree">Bachelor's Degree</option>
                <option value="Master's Degree">Master's Degree</option>
              </select>
              {/* Custom Arrow */}
              <ArrowRight className="absolute right-0 bottom-3 text-gray-900 rotate-90" size={16} />
            </div>
          </div>

          {/* PREMIUM CTA BUTTON */}
          <button className="relative w-full bg-linear-to-r from-gold to-blue-950 group overflow-hidden  text-white py-4 rounded-full font-bold text-sm uppercase tracking-[0.2em] shadow-lg active:scale-95 transition-all">
            {/* Gradient Overlay on Hover */}
            <div className="absolute inset-0  opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative flex items-center justify-center gap-3">
               Confirm My Registration
            </div>
          </button>

          <p className="text-center text-sm text-gray-900 ">
            Your privacy is important. We never share your details.
          </p>

        </form>
      </div>
    </div>
  );
};

export default PopupForm;