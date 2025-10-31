// src/components/Layout.js
import React from "react";
import Header from '../pages/Header';
import Footer from '../pages/Footer';
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <Header />
      <main style={{ minHeight: "80vh" }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
