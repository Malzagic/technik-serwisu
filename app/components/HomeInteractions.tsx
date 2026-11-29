"use client";

import { useState, type ReactNode } from "react";
import ContactModal from "./ContactModal";
import ReviewGate from "./ReviewGate";
import ShippingModal from "./ShippingModal";

interface ModalTriggerProps {
  children: ReactNode;
  className: string;
  ariaLabel?: string;
}

export function ContactRequestButton({ children, className, ariaLabel }: ModalTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className} aria-label={ariaLabel}>
        {children}
      </button>
      <ContactModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}

export function ShippingInstructionsButton({ children, className }: ModalTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        {children}
      </button>
      <ShippingModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}

export function ReviewRequestButton({ children, className }: ModalTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        {children}
      </button>
      <ReviewGate isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
