import React, { createContext, useContext, useState } from 'react';

const QuoteContext = createContext(null);

export const QuoteProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');

  const openQuoteModal = (serviceName = '') => {
    setPrefilledService(serviceName);
    setIsOpen(true);
  };

  const closeQuoteModal = () => {
    setIsOpen(false);
    setPrefilledService('');
  };

  return (
    <QuoteContext.Provider value={{ isOpen, prefilledService, openQuoteModal, closeQuoteModal }}>
      {children}
    </QuoteContext.Provider>
  );
};

export const useQuote = () => {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return context;
};
