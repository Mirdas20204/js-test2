import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Gmaill from "./pages/Gmaill";
import Reviews from "./pages/reviews";
import Viewall from "./Viewall";
import Registration from "./pages/registration";
import Entrance from "./pages/Entrance";
import Login from "./pages/login";
import Discounts from "./pages/discounts";
import Contacts from "./pages/Contacts";
import Characterr from "./pages/characterr";
import CharacterrHP from "./pages/characterrhp";
import CharacterrIphone from "./pages/characterriphone";
import CharacterrTablet from "./pages/charactertablet";
import Delivery from "./pages/delivery";
import Catalog from "./pages/Catalog";
import Shops from "./pages/shops";
import Types from "./pages/Types";
import Modular from "./pages/Modular";
import Advertisements from './pages/advertisements';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/home" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gmaill" element={<Gmaill />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/viewall" element={<Viewall />} />
        <Route path="/entrance" element={<Entrance />} />
        <Route path="/login" element={<Login />} />
        <Route path="/discounts" element={<Discounts />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/characterr" element={<Characterr />} />
        <Route path="/characterrhp" element={<CharacterrHP />} />
        <Route path="/characterriphone" element={<CharacterrIphone />} />
        <Route path="/charactertablet" element={<CharacterrTablet />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/types" element={<Types />} />
        <Route path="/modular" element={<Modular />} />
        <Route path="/advertisements" element={<Advertisements />} />
      </Routes>
    </Router>
  );
}

export default App;
