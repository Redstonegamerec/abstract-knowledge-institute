import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { emptyEnquiry } from "../utils/whatsapp.js";
import EnquiryModal from "./EnquiryModal";

const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialValues, setInitialValues] = useState(emptyEnquiry);

  const openEnquiry = useCallback((values = {}) => {
    setInitialValues({ ...emptyEnquiry, ...values });
    setIsOpen(true);
  }, []);
  const closeEnquiry = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({
      openEnquiry,
      closeEnquiry,
    }),
    [openEnquiry, closeEnquiry]
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal open={isOpen} onClose={closeEnquiry} initialValues={initialValues} />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used inside EnquiryProvider");
  }
  return context;
}
