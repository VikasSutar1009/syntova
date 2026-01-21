// import React from 'react';
// import Home from './pages/Home';
// import { ModalProvider } from './context/ModalContext';

// export default function App() {
//   return (
//     <ModalProvider>
//       <Home />
//     </ModalProvider>
//   );
// }

// import Navbar from "./components/Navbar";
// import ContactInfoModal from "./components/ContactInfomodal";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <ContactInfoModal />
//     </>
//   );
// }

// export default App;

import React from "react";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import ContactInfoModal from "./components/ContactInfomdal";
import { ModalProvider } from "./context/ModalContext";
import CaseStudyModal from "./components/CaseStudyModal";

export default function App() {
  return (
    <ModalProvider>
      <Navbar />
      <Home />
      <ContactInfoModal />
      <CaseStudyModal />
    </ModalProvider>
  );
}
