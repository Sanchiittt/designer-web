"use client";

import { useEffect } from "react";
import Image from "next/image";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function NewsletterModal({ open, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60">
      {/* MODAL */}
      <div className="relative bg-[#f6f1eb] w-[520px] px-12 py-14 text-[#7a5a48]">

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl opacity-60 hover:opacity-100"
        >
          ×
        </button>

        {/* ICON IMAGE */}
        <div className="flex justify-center mb-10">
          <Image
            src="/images/newsletter-icon.png"   // 👈 put your image here
            alt="Newsletter"
            width={120}
            height={120}
          />
        </div>

        {/* TITLE */}
        <p className="text-center text-[13px] tracking-widest mb-10">
          SIGN UP TO OUR NEWSLETTER
        </p>

        {/* CHECKBOX */}
        <div className="flex justify-center text-[13px] tracking-widest mb-10">
          <label className="flex items-center gap-3">
            <input type="checkbox" />
            STUDIO ASHBY
          </label>
        </div>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Your Email"
          className="w-full bg-transparent border-b border-[#7a5a48]
                     pb-3 mb-8 outline-none
                     placeholder:text-[#7a5a48]/60 text-[14px]"
        />

        {/* CONSENT */}
        <label className="flex items-start gap-3 text-[12px] mb-10">
          <input type="checkbox" className="mt-1" />
          <span>
            I consent to the{" "}
            <a href="/privacy-policy" className="underline">
              Terms & Conditions
            </a>
          </span>
        </label>

        {/* BUTTON */}
        <button
          className="w-full border border-[#7a5a48] py-4
                     text-[12px] tracking-widest
                     hover:bg-[#7a5a48] hover:text-[#f6f1eb]
                     transition"
        >
          SUBSCRIBE
        </button>
      </div>
    </div>
  );
}
