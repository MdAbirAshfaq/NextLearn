import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from '../Components/Root/Root';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root
  },
]);