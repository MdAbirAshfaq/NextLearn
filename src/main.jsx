import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router/dom";
import { router } from './Routes/Routes.jsx';
import { EnrolledCoursesProvider } from './Components/EnrolledCoursesContext/EnrolledCoursesContext.jsx';



createRoot(document.getElementById('root')).render(
  <EnrolledCoursesProvider>
    <RouterProvider router={router} />
  </EnrolledCoursesProvider>,
)
