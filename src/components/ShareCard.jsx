import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaQrcode, FaTimes, FaLink, FaAddressCard, FaShareAlt, FaCheck } from "react-icons/fa";
import "./ShareCard.css";

const SITE_URL = "https://navneetkishan.me";
const LINKEDIN_URL = "https://www.linkedin.com/in/navneet-kishan-s/";
const EMAIL = "navneetkishan54@gmail.com";

// Contact card for "Save contact": tap it at a conference and the details land
// straight in the phone's address book.
const VCARD = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Srinivasan;Navneet Kishan;;;",
  "FN:Navneet Kishan Srinivasan",
  "ORG:FAU Erlangen-Nürnberg",
  "TITLE:MSc Data Science Student",
  `EMAIL;TYPE=INTERNET:${EMAIL}`,
  `URL:${SITE_URL}`,
  `X-SOCIALPROFILE;TYPE=linkedin:${LINKEDIN_URL}`,
  "ADR;TYPE=HOME:;;;Erlangen;Bavaria;;Germany",
  "END:VCARD",
].join("\r\n");

function downloadVCard() {
  const blob = new Blob([VCARD], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Navneet-Kishan-Srinivasan.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ShareCard() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef(null);
  const canShare = typeof navigator !== "undefined" && !!navigator.share;

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_) {
      /* clipboard unavailable: the URL is still shown on screen */
    }
  };

  const nativeShare = () =>
    navigator
      .share({ title: "Navneet Kishan Srinivasan", text: "Portfolio", url: SITE_URL })
      .catch(() => {});

  return (
    <>
      <button
        type="button"
        className="share-fab"
        onClick={() => setOpen(true)}
        aria-label="Share portfolio: QR code and contact card"
      >
        <FaQrcode />
        <span>Share</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="share-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="share-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Share this portfolio"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                ref={closeRef}
                className="share-close"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <FaTimes />
              </button>

              <p className="share-eyebrow">Let's connect</p>
              <h3>Navneet Kishan Srinivasan</h3>
              <p className="share-sub">Scan to open my portfolio</p>

              <div className="share-qr">
                <img
                  src={`${process.env.PUBLIC_URL}/qr.svg`}
                  alt={`QR code linking to ${SITE_URL}`}
                  width="220"
                  height="220"
                />
              </div>
              <p className="share-url">navneetkishan.me</p>

              <div className="share-actions">
                <button type="button" onClick={downloadVCard} className="share-primary">
                  <FaAddressCard /> Save contact
                </button>
                <button type="button" onClick={copy}>
                  {copied ? <FaCheck /> : <FaLink />} {copied ? "Copied" : "Copy link"}
                </button>
                {canShare && (
                  <button type="button" onClick={nativeShare}>
                    <FaShareAlt /> Share
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
