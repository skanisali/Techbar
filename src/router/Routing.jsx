import React from 'react';
import { Routes, Route } from 'react-router-dom';

import NavBar from '../components/Navbar';
import Footer from '../components/Footer';

import Home from '../pages/Home';
import Latest from '../pages/Latest';
import Tech from '../pages/Tech';
import Reviews from '../pages/Reviews';
import AI from '../pages/AI';
import Apple from '../pages/Apple';
import Windows from '../pages/Windows';
import BlogDetail from '../components/BlogDetail';
import CreateBlog from '../components/CreateBlog';
import EditBlog from '../components/EditBlog';

function Routing() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/latest" element={<Latest />} />
        <Route path="/tech" element={<Tech />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/ai" element={<AI />} />
        <Route path="/apple" element={<Apple />} />
        <Route path="/windows" element={<Windows />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/edit/:id" element={<EditBlog />} />
      </Routes>
      <Footer />
    </>
  );
}

export default Routing;
