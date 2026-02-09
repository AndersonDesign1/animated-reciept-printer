"use client";

import { Printer } from "@/components/Printer";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useState } from "react";

export function PrinterInteraction() {
  const [isPrinted, setIsPrinted] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#e5e5e5] py-20 font-[family-name:var(--font-jakarta)]">
      <div className="flex flex-col items-center gap-12">
        {/* Printer Component */}
        <Printer isPrinted={isPrinted} />

        {/* Text and Buttons */}
        <div className="flex flex-col items-center gap-8 relative z-50">
          <AnimatePresence mode="wait">
            {!isPrinted ? (
              <motion.div
                key="print-button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-8"
              >
                <div className="flex flex-col items-center gap-4 text-center text-[#101010]">
                  <h1 className="text-xl font-semibold">Payment Successful</h1>
                  <p className="text-base text-[#101010]">
                    You are all set - now let the chai times roll!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPrinted(true)}
                  className="flex h-[54px] w-full max-w-[340px] items-center justify-center gap-2.5 rounded-full bg-[#229cff] p-2.5 transition-colors hover:bg-[#1a8ce6]"
                >
                  <div className="relative size-6">
                    <Image
                      src="/printer-icon.svg"
                      alt="Printer icon"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <p className="text-base font-semibold text-white">
                    Print receipt
                  </p>
                </button>
              </motion.div>
            ) : (
              /* Reset Button - Consistent Style */
              <motion.button
                key="reset-button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 0.5 }}
                type="button"
                onClick={() => setIsPrinted(false)}
                className="mt-8 flex h-[54px] items-center justify-center rounded-full border-2 border-[#229cff] bg-transparent px-8 py-2 text-base font-semibold text-[#229cff] transition-colors hover:bg-[#229cff] hover:text-white"
              >
                Reset / Print Again
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
