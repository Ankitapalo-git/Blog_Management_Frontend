import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import Signup from './pages/Signup';
import AboutUs from './pages/Aboutus';
import ContactUs from './pages/Contactus';
import Dashboard from './pages/Dashboard';
import CreateBlog from './pages/CreateBlog';
import GetBlog from './pages/GetBlog';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/aboutus" element={<AboutUs />} />
      <Route path="/contactus" element={<ContactUs />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/createblog" element={<CreateBlog />} /> 
      <Route path="/getblog" element={<GetBlog />} />
    </Routes>
  );
};

export default App;
