// import { createContext, useContext, useState } from "react";

// const ModalContext = createContext(undefined);

// export const ModalProvider = ({ children }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   const openModal = () => setIsOpen(true);
//   const closeModal = () => setIsOpen(false);

//   return (
//     <ModalContext.Provider value={{ isOpen, openModal, closeModal }}>
//       {children}
//     </ModalContext.Provider>
//   );
// };

// export const useModal = () => {
//   const context = useContext(ModalContext);
//   if (!context) {
//     throw new Error("useModal must be used inside ModalProvider");
//   }
//   return context;
// };

import { createContext, useContext, useState } from "react";

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);

  const openModal = (caseStudy) => {
    setSelectedCase(caseStudy);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedCase(null);
  };

  return (
    <ModalContext.Provider
      value={{ isOpen, openModal, closeModal, selectedCase }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);
