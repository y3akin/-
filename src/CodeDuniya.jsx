import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './Pages/Home'
import Rootlayout from './Components/Rootlayout/Rootlayout';
import Contact from './Pages/Contact';
// import About from './Pages/About';


const CodeDuniya = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      Component: Rootlayout,
      children: [
        { index: true, Component: Home },
        { path: "contact", Component: Contact }
      ],
    },
  ]);

  return <RouterProvider router={router} />
}

export default CodeDuniya;
