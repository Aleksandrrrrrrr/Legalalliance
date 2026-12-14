import { createContext, useState } from "react";

export const MyContext = createContext();

export const MyContextProvider = ({ children }) => {
  const [isBurgerMenu, setIsBurgerMenu] = useState(false);

  const switchIsBurgerMenu = () => setIsBurgerMenu((prev) => !prev);

  return (
    <MyContext.Provider value={{ isBurgerMenu, switchIsBurgerMenu }}>
      {children}
    </MyContext.Provider>
  );
};
