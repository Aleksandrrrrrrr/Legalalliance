import "./App.scss";

import { Route, Routes } from "react-router-dom";
import Nav from "./components/Nav/Nav";
import Footer from "./components/Section6/Footer";
import Homepage from "./pages/Homepage/Homepage";
import About_me from "./pages/About_me/About_me";
import Price from "./pages/Price/Price";
import Information from "./pages/Information/Information";
import Forma from "./components/Section2/Forma.jsx";

const App = () => {
  return (
    <>
      <Nav />
      <Routes>
        <Route element={<Homepage />} path={"/Homepage"} />
        <Route element={<About_me />} path={"/About_me"} />
        <Route element={<Price />} path={"/Price"} />
        <Route element={<Information />} path={"/Information"} />
        <Route element={<Forma />} path={"/Contact_us"} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
