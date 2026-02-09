"use client";

import { motion } from "motion/react";
import Image from "next/image";

interface PrinterProps {
  isPrinted: boolean;
}

export function Printer({ isPrinted }: PrinterProps) {
  // Animation variants
  const paperVariants = {
    // Hidden: Pull receipt up so only the zig-zag/scalloped tip is visible.
    // Receipt container height is 500px.
    // We want just the bottom ~12-16px (the cut) to be visible.
    hidden: { y: -484 }, 
    visible: { y: 0 },
  };

  return (
    // Animate height of the whole component wrapper to accommodate the sliding receipt
    <motion.div 
      className="relative flex w-[425px] flex-col items-center pt-[126px]"
      initial={{ height: 260 }} 
      animate={{ height: isPrinted ? 720 : 260 }}
      transition={{ duration: 2.5, ease: "easeInOut" }}
    >
      {/* --- PRINTER BODY GRAPHICS (Static Background) --- */}
      <div className="absolute left-0 top-0 z-10 h-[166px] w-[425px]">
         {/* Main Grey Body */}
        <div className="absolute left-0 top-0 h-[166px] w-[425px] rounded-bl-[24px] rounded-br-[24px] rounded-tl-[16px] rounded-tr-[16px] bg-[#f4f4f4] shadow-[0px_8px_20.9px_0px_rgba(0,0,0,0.25)]" />
        
        {/* Lights/Glows (Top part mostly) */}
        <div className="absolute left-[2px] top-[63px] h-[33px] w-[421px] rounded-[40px] bg-black opacity-40 blur-[6px]" />
        <div className="absolute left-0 top-[13px] h-[16px] w-[425px] rounded-[40px] bg-black opacity-12 blur-[6px]" />
        <div className="absolute left-[1px] top-[32px] h-[16px] w-[425px] rounded-[40px] bg-black opacity-4 blur-[6px]" />
        <div className="absolute left-0 top-[49px] h-[6px] w-[423px] bg-white blur-[6.2px]" />
        <div className="absolute left-[9px] top-[3px] h-[6px] w-[409px] bg-white blur-[1.9px]" />

        {/* Slot Hole Background */}
        <div className="absolute left-[16px] top-[72px] h-[34px] w-[393px] rounded-[11px] border border-solid border-[#3d3d3d] bg-[#444]" />
      </div>

      {/* --- TOP LID MASK (Z-30) --- */}
      {/* Duplicated top part of the body to cover the paper as it emerges */}
      <div className="absolute left-0 top-0 z-30 h-[72px] w-[425px] overflow-hidden pointer-events-none">
         {/* Main Grey Body (Clipped) */}
        <div className="absolute left-0 top-0 h-[166px] w-[425px] rounded-bl-[24px] rounded-br-[24px] rounded-tl-[16px] rounded-tr-[16px] bg-[#f4f4f4] shadow-[0px_8px_20.9px_0px_rgba(0,0,0,0.25)]" />
        
        {/* Lights/Glows (Top part duplicates) */}
        <div className="absolute left-[2px] top-[63px] h-[33px] w-[421px] rounded-[40px] bg-black opacity-40 blur-[6px]" />
        <div className="absolute left-0 top-[13px] h-[16px] w-[425px] rounded-[40px] bg-black opacity-12 blur-[6px]" />
        <div className="absolute left-[1px] top-[32px] h-[16px] w-[425px] rounded-[40px] bg-black opacity-4 blur-[6px]" />
        <div className="absolute left-0 top-[49px] h-[6px] w-[423px] bg-white blur-[6.2px]" />
        <div className="absolute left-[9px] top-[3px] h-[6px] w-[409px] bg-white blur-[1.9px]" />
      </div>

      {/* --- RECEIPT CONTAINER (The Clipping Mask) --- */}
      {/* UPDATE: Moved up to 75px to cover the slot more realistically. Paper comes 'through' the hole. */}
      {/* Added pointer-events-none to prevent blocking buttons below when receipt is hidden but container still takes space */}
      <div className="absolute left-0 top-[79px] z-20 h-[620px] w-[425px] overflow-hidden flex justify-center pointer-events-none">
           <motion.div 
             initial="hidden"
             animate={isPrinted ? "visible" : "hidden"}
             variants={paperVariants}
             transition={{ duration: 2.5, ease: "easeInOut" }}
             className="relative h-[500px] w-[426px]"
           >
                {/* Visual Paper Width is 382px, Centered in 426px container */}
                {/* Visual Paper Width is 382px, Centered in 426px container */}
                <div 
                  className="absolute left-[22px] top-0 h-[500px] w-[382px]"
                  style={{
                    maskImage: "linear-gradient(to bottom, black calc(100% - 10px), transparent calc(100% - 10px)), radial-gradient(circle at bottom, transparent 6px, black 6.5px)",
                    WebkitMaskImage: "linear-gradient(to bottom, black calc(100% - 10px), transparent calc(100% - 10px)), radial-gradient(circle at bottom, transparent 6px, black 6.5px)",
                    maskSize: "100% 100%, 20px 20px",
                    WebkitMaskSize: "100% 100%, 20px 20px",
                    maskPosition: "top, bottom",
                    WebkitMaskPosition: "top, bottom",
                    maskRepeat: "no-repeat, repeat-x",
                    WebkitMaskRepeat: "no-repeat, repeat-x",
                    maskComposite: "add", 
                    WebkitMaskComposite: "source-over"
                  }}
                >
                   {/* Paper Background */}
                   <div className="absolute inset-0 bg-white" />
                   
                   {/* Content */}
                   <div className="absolute left-[16px] top-[50px] flex w-[350px] flex-col gap-[32px] items-center">
                         {/* Header */}
                        <div className="flex w-[323px] shrink-0 flex-col items-center gap-[21px] text-center text-[#101010]">
                          <p className="w-full font-[family-name:var(--font-jakarta)] text-[20px] font-semibold leading-[normal]">
                            Payment Successful
                          </p>
                          <p className="w-full font-[family-name:var(--font-jakarta)] text-[16px] font-normal leading-[1.5]">
                            Your payment has been successfully done .
                          </p>
                        </div>
        
                        {/* Separator - Dotted Line */}
                        <div className="w-[204px] border-b-2 border-dashed border-[#ccc] shrink-0" />
        
                        {/* Amount */}
                        <div className="flex w-[107px] shrink-0 flex-col items-center gap-[21px] text-center">
                          <p className="w-full font-[family-name:var(--font-jakarta)] text-[16px] font-normal leading-[1.5] text-[#101010]">
                            Total Payment
                          </p>
                          <p className="w-full font-[family-name:var(--font-jakarta)] text-[32px] font-bold leading-[normal] text-[#229cff]">
                            $100
                          </p>
                        </div>
        
                        {/* Details Grid */}
                        <div className="flex w-full shrink-0 flex-col items-start gap-[24px] text-[12px] text-[#101010] leading-[1.5]">
                          <div className="flex justify-between w-full px-4">
                            <span className="font-[family-name:var(--font-jakarta)] font-normal">Date and time</span>
                            <span className="font-[family-name:var(--font-jakarta)] font-semibold text-right">Dec 15, 2025 | 8:58:45 PM</span>
                          </div>
                           <div className="flex justify-between w-full px-4">
                            <span className="font-[family-name:var(--font-jakarta)] font-normal">Transaction No.</span>
                            <span className="font-[family-name:var(--font-jakarta)] font-semibold text-right">250754834733743284485323</span>
                          </div>
                           <div className="flex justify-between w-full px-4">
                            <span className="font-[family-name:var(--font-jakarta)] font-normal">Sender Details</span>
                            <span className="font-[family-name:var(--font-jakarta)] font-semibold text-right">@John Deo</span>
                          </div>
                           <div className="flex justify-between w-full px-4">
                            <span className="font-[family-name:var(--font-jakarta)] font-normal">Recipient Details</span>
                            <div className="text-right">
                                 <p className="font-[family-name:var(--font-jakarta)] font-normal">LLOYD BANK | 1234567890</p>
                                 <p className="font-[family-name:var(--font-jakarta)] font-semibold">Victory Boi Emeke</p>
                            </div>
                          </div>
                        </div>
                        
                         {/* Footer Logo */}
                        <div className="flex items-center gap-[12px] mt-4 opacity-50">
                            <div className="relative h-[16px] w-[28px]">
                                <Image src="/meridian-symbol.svg" alt="Meridian Logo" fill className="object-contain" />
                            </div>
                            <p className="text-center font-[family-name:var(--font-poppins)] text-[11px] font-semibold text-[#1b1b1b]">
                                Meridian Finance
                            </p>
                        </div>
                   </div>

                   {/* Shadow Overlay at the bottom (tip) */}
                   <motion.div 
                     className="absolute bottom-0 left-0 w-full h-[40px] pointer-events-none"
                     initial={{ opacity: 0.56 }}
                     animate={{ opacity: isPrinted ? 0 : 0.56 }}
                     transition={{ duration: 0.8, ease: "easeOut" }}
                     style={{
                       borderRadius: "12px 12px 0 0",
                       background: "linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.00) 100%)"
                     }}
                   />
                </div>
           </motion.div>
      </div>

    </motion.div>
  );
}
