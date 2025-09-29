import React from "react";
import "./App.css";
import Signup from "./components/Auth/TeacherSignup";
import Navbar from "./components/navbar/NavBar";
import Login from "./components/Auth/Login";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import UsersTable from "./components/TeacherTable/UsersTable";
import Dashboard from "./components/dashboard/Dashboard";
import CoursesDashboard from "./components/dashboard/CoursesDashboard";
import ProtectedRoute from "./components/protectedroute/ProtectedRoute";
import CourseProtectedRoute from "./components/protectedroute/CoursesProtectedRoute";
import SideBar from "./components/sidebar/SideBar";
import StudentSideBar from "./components/sidebar/StudentSideBar";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Navbar />
          <Signup />
        </>
      ),
    },
    {
      path: "/login",
      element: (
        <>
          <Navbar />
          <Login />
        </>
      ),
    },
    // {
    //   path: "/users",
    //   element: (
    //     <>
    //       <Navbar />
    //       <UsersTable />
    //     </>
    //   ),
    // },
    {
      path: "/dashboard",
      element: (
        <>
          {/* <Navbar /> */}
          <ProtectedRoute>
            <SideBar/>
            <Dashboard />
          </ProtectedRoute>
        </>
      ),
    },
    {
      path: "/coursedashboard",
      element: (
        <>
          <CourseProtectedRoute>
            <div>
              <StudentSideBar/>
              <CoursesDashboard/>
            </div>
          </CourseProtectedRoute>
        </>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
