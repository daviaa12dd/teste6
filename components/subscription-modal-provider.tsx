"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface SubscriptionModalContext {
  subscription: null; // TODO: Replace with proper subscription type when implemented
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  openModal: () => void;
  closeModal: () => void;
}

const SubscriptionModalContext = createContext<SubscriptionModalContext | null>(null);

interface SubscriptionModalProviderProps {
  children: ReactNode;
}

export function SubscriptionModalProvider({ children }: SubscriptionModalProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [subscription] = useState(null); // Replace with actual subscription state

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const value = {
    subscription,
    isOpen,
    setIsOpen,
    openModal,
    closeModal,
  };

  return (
    <SubscriptionModalContext.Provider value={value}>
      {children}
    </SubscriptionModalContext.Provider>
  );
}

export function useSubscriptionModal() {
  const context = useContext(SubscriptionModalContext);
  if (!context) {
    throw new Error("useSubscriptionModal must be used within a SubscriptionModalProvider");
  }
  return context;
}