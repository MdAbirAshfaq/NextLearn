import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from '../Components/Root/Root';
import Home from '../Components/Home/Home';
import Courses from '../Components/Courses/Courses';
import Dashboard from '../Components/Dashboard/Dashboard';
import MyCourse from '../Pages/MyCourse/MyCourse';
import AddedCourse from '../Pages/AddedCourse/AddedCourse';
import AddCourse from '../Pages/AddCourse/AddCourse';
import Register from '../Pages/LogIn/Login';
import Login from '../Pages/register/Register';
import Error from '../Components/Error/Error';
import PrivateRoute from '../Components/PrivateRoute/PrivateRoute';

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
            element: (  <PrivateRoute> <Courses /> </PrivateRoute>)
        },
        {
            path: "/Dashboard",
            Component: Dashboard,
        },
        {
          path: "/MyCourse",
          element: (<PrivateRoute><MyCourse /></PrivateRoute>)
        },
        {
          path: "/AddedCourse",
          Component: AddedCourse
        },
        {
          path: "/AddCourse",
          Component: AddCourse
        },
        {
          path: "/Register",
          Component: Login
        },
        {
          path: "/Login",
          Component: Register
        }





    ]
  },
]);