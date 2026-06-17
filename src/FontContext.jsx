import { createContext, useContext } from "react";

const FontContext = createContext(null);

export function FontProvider({ children, selectedFontId, setSelectedFontId }) {
  return (
    <FontContext.Provider value={{ selectedFontId, setSelectedFontId }}>
      {children}
    </FontContext.Provider>
  );
}

export function useFontContext() {
  const context = useContext(FontContext);
  if (!context) {
    throw new Error("useFontContext must be used within FontProvider");
  }
  return context;
}
