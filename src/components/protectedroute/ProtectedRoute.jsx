// import React from "react";
// import { Navigate } from "react-router-dom";

// const ProtectedRoute = ({ children }) => {
//   const teacherId = localStorage.getItem("teacherId");

//   if (!teacherId) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// };

// export default ProtectedRoute;


const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("teacherToken");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;