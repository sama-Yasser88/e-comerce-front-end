import { useState } from 'react'
import './App.css'
import MasterLayout from './components/MasterLayout/MasterLayout'
import Home from './components/Home/Home'
import About from './components/About/about'
import Contact from './components/Contact/Contact'
import NotFound from "./components/NotFound/NotFound";
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import Products from './components/Products/Products'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'

function App() {
  // Protected Route Component
  const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    if (!token) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navigate to="/login" replace />, 
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/",
      element: <ProtectedRoute><MasterLayout /></ProtectedRoute>,
      errorElement: <NotFound />,
      children: [
        { path: "home", element: <Home /> },
        { path: "about", element: <About /> },
        { path: "contact", element: <Contact /> },
        { path: "products", element: <Products /> },
      ]
    },
  ]);

  return (
    <RouterProvider router={router} />
  )
}

export default App