import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from '../Components/Root/Root';
import Home from '../Components/Home/Home';
import Courses from '../Components/Courses/Courses';
import Dashboard from '../Components/Dashboard/Dashboard';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children: [
        {
            index:true,
            path: "/",
            Component: Home,
        },
        {
            path: "/Courses",
            loader: ()=> fetch('course.json'),
            Component: Courses,
        },
        {
            path: "/Dashboard",
            Component: Dashboard,
        }





    ]
  },
]);