// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import style from "./TeacherLogin.module.css";

// // Validation schema
// const loginSchema = Yup.object().shape({
//   email: Yup.string()
//     .trim()
//     .strict(true)
//     .matches(
//       /^(?!\s)([^\s@]+@[^\s@]+\.[A-Za-z]{2,})(?!\s)$/,
//       "Enter a valid email"
//     )
//     .required("Email is required"),

//   password: Yup.string()
//     .trim()
//     .strict(true)
//     .matches(
//       /^(?![\d!@#$%^&*])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?!\s).{8,}$/,
//       "Password must be strong"
//     )
//     .required("Password is required"),
// });

// function TeacherLogin() {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div className={style.loginContainer}>
//       <Formik
//         initialValues={{ email: "", password: "" }}
//         validationSchema={loginSchema}
//         onSubmit={async (values, { setSubmitting }) => {
//           try {
//             const response = await axios.post(
//               "http://localhost:5000/teacher/login",
//               values
//             );

//             if (response.data.success) {
//               // console.log("Login Response:", response.data); // Debugging line

//               //Tokent set in local storage
//               localStorage.setItem("teacherToken", response.data.teacherToken);

//               toast.success(response.data.message || "Login successful!");
//               navigate("/dashboard");
//             } else {
//               toast.error(response.data.message || "Invalid credentials!");
//             }
//           } catch (error) {
//             console.error(error.response?.data || error.message);
//             toast.error(
//               error.response?.data?.message || "Something went wrong!"
//             );
//           } finally {
//             setSubmitting(false);
//           }
//         }}
//       >
//         {({ isSubmitting }) => (
//           <Form className={style.loginForm}>
//             <h2>Login</h2>

//             <div>
//               <Field
//                 type="email"
//                 name="email"
//                 placeholder="Enter Email"
//                 className={style.inputField}
//               />
//               <ErrorMessage
//                 name="email"
//                 component="p"
//                 className={style.errorTextLogin}
//               />
//             </div>

//             <div className={style.passwordWrapper}>
//               <Field
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Enter Password"
//                 className={style.inputField}
//               />
//               <span
//                 className={style.eyeIcon}
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </span>
//             </div>
//             <ErrorMessage
//               name="password"
//               component="p"
//               className={style.errorTextpass}
//             />

//             {/* Role Selection */}
//             <div className={style.radioBtn}>
//               <label>Login as:</label>
//               <div className="roleGroup flex flex-row gap-6 mt-3 mb-3">
//                 <label className="flex flex-row items-center gap-2">
//                   <Field
//                     type="radio"
//                     name="role"
//                     value="teacher"
//                     defaultChecked
//                     className="accent-[#26A592] cursor-pointer"
//                   />
//                   Teacher
//                 </label>
//                 <label className="flex flex-row items-center gap-2">
//                   <Field
//                     type="radio"
//                     name="role"
//                     value="student"
//                     className="accent-[#26A592] cursor-pointer"
//                   />
//                   Student
//                 </label>
//               </div>
//             </div>

//             <button
//               type="submit"
//               className={style.submitBtn}
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? "Logging in..." : "Login"}
//             </button>

//             <p className={style.formFooter}>
//               Don’t have an account?{" "}
//               <span className={style.link} onClick={() => navigate("/")}>
//                 Sign Up
//               </span>
//             </p>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );
// }

// export default TeacherLogin;
// =====================================================================================================================
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import style from "./TeacherLogin.module.css";

// // Validation schema
// const loginSchema = Yup.object().shape({
//   email: Yup.string()
//     .trim()
//     .strict(true)
//     .matches(
//       /^(?!\s)([^\s@]+@[^\s@]+\.[A-Za-z]{2,})(?!\s)$/,
//       "Enter a valid email"
//     )
//     .required("Email is required"),

//   password: Yup.string()
//     .trim()
//     .strict(true)
//     .matches(
//       /^(?![\d!@#$%^&*])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?!\s).{8,}$/,
//       "Password must be strong"
//     )
//     .required("Password is required"),
// });

// function TeacherLogin() {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div className={style.loginContainer}>
//       <Formik
//         initialValues={{ email: "", password: "", role: "teacher" }} // default teacher
//         validationSchema={loginSchema}
//         onSubmit={async (values, { setSubmitting }) => {  // onSubmit handler
//           try {
//             let apiUrl =
//               values.role === "teacher"
//                 ? "http://localhost:5000/teacher/login"
//                 : "http://localhost:5000/student/login";

//             const response = await axios.post(apiUrl, values);

//             if (response.data.success) {
//               // Token set in local storage
//               localStorage.setItem(
//                 values.role === "teacher" ? "teacherToken" : "studentToken",
//                 response.data.token
//               );

//               toast.success(response.data.message || "Login successful!");
//               navigate("/dashboard");
//             } else {
//               toast.error(response.data.message || "Invalid credentials!");
//             }
//           } catch (error) {
//             console.error(error.response?.data || error.message);
//             toast.error(
//               error.response?.data?.message || "Something went wrong!"
//             );
//           } finally {
//             setSubmitting(false);
//           }
//         }}
//       >
//         {({ isSubmitting }) => (
//           <Form className={style.loginForm}>
//             <h2>Login</h2>

//             <div>
//               <Field
//                 type="email"
//                 name="email"
//                 placeholder="Enter Email"
//                 className={style.inputField}
//               />
//               <ErrorMessage
//                 name="email"
//                 component="p"
//                 className={style.errorTextLogin}
//               />
//             </div>

//             <div className={style.passwordWrapper}>
//               <Field
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Enter Password"
//                 className={style.inputField}
//               />
//               <span
//                 className={style.eyeIcon}
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </span>
//             </div>
//             <ErrorMessage
//               name="password"
//               component="p"
//               className={style.errorTextpass}
//             />

//             {/* Role Selection */}
//             <div className={style.radioBtn}>
//               <label>Login as:</label>
//               <div className="roleGroup flex flex-row gap-6 mt-3 mb-3">
//                 {/* <label style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                 <Field type="radio" name="role" value="teacher" defaultChecked />
//                 Teacher
//                 </label>

//               <label style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//                 <Field type="radio" name="role" value="student" />
//                 Student
//               </label> */}

//                 <label className="flex flex-row items-center gap-2">
//                   <Field
//                     type="radio"
//                     name="role"
//                     value="teacher"
//                     defaultChecked
//                     className="accent-[#26A592] cursor-pointer"
//                   />
//                   Teacher
//                 </label>

//                 <label className="flex flex-row items-center gap-2">
//                   <Field
//                     type="radio"
//                     name="role"
//                     value="student"
//                     className="accent-[#26A592] cursor-pointer"
//                   />
//                   Student
//                 </label>
//               </div>
//             </div>

//             <button
//               type="submit"
//               className={style.submitBtn}
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? "Logging in..." : "Login"}
//             </button>

//             <p className={style.formFooter}>
//               Don’t have an account?{" "}
//               <span className={style.link} onClick={() => navigate("/")}>
//                 Sign Up
//               </span>
//             </p>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );
// }

// export default TeacherLogin;

// =============================================================================


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { FaEye, FaEyeSlash } from "react-icons/fa";
// import style from "./TeacherLogin.module.css";

// // Validation schema
// const loginSchema = Yup.object().shape({
//   email: Yup.string()
//     .trim()
//     .strict(true)
//     .matches(
//       /^(?!\s)([^\s@]+@[^\s@]+\.[A-Za-z]{2,})(?!\s)$/,
//       "Enter a valid email"
//     )
//     .required("Email is required"),

//   password: Yup.string()
//     .trim()
//     .strict(true)
//     .matches(
//       // /^(?![\d!@#$%^&*])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?!\s).{8,}$/,
//       /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d\s]).{8,14}$/,
//       "Password must be strong"
//     )
//     .required("Password is required"),
// });

// function TeacherLogin() {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [role, setRole] = useState("teacher"); // State to manage role selection

//   return (
//     <div className={style.loginContainer}>
//       <Formik
//         initialValues={{ email: "", password: "" }}
//         validationSchema={loginSchema}
//         onSubmit={async (values, { setSubmitting }) => {
//           try {
//             // API route selection
//             let apiUrl =
//               role === "teacher"
//                 ? "http://localhost:5000/teacher/login"
//                 : "http://localhost:5000/student/login";

//             const response = await axios.post(apiUrl, values);

//             if (response.data.success) {
//               // Save token according to role
//               if (values.role === "teacher") {
//                 localStorage.setItem("teacherToken", response.data.teacherToken);
//               } else {
//                 localStorage.setItem("studentToken", response.data.studentToken);
//               }

//               toast.success(response.data.message || "Login successful!");
//               navigate("/dashboard");
//             } else {
//               toast.error(response.data.message || "Invalid credentials!");
//             }
//           } catch (error) {
//             console.error(error.response?.data || error.message);
//             toast.error(
//               error.response?.data?.message || "Something went wrong!"
//             );
//           } finally {
//             setSubmitting(false);
//           }
//         }}
//       >
//         {({ isSubmitting }) => (
//           <Form className={style.loginForm}>
//             <h2>Login</h2>
//             <div>
//               <Field
//                 type="email"
//                 name="email"
//                 placeholder="Enter Email"
//                 className={style.inputField}
//               />
//               <ErrorMessage
//                 name="email"
//                 component="p"
//                 className={style.errorTextLogin}
//               />
//             </div>

//             <div className={style.passwordWrapper}>
//               <Field
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Enter Password"
//                 className={style.inputField}
//               />
//               <span
//                 className={style.eyeIcon}
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </span>
//             </div>
//             <ErrorMessage
//               name="password"
//               component="p"
//               className={style.errorTextpass}
//             />

//             {/* Role Selection */}
//             <div className={style.radioBtn}>
//               <label>Login as:</label>
//               <div className="roleGroup flex flex-row gap-6 mt-3 mb-3">
//                 <label className="flex flex-row items-center gap-2">
//                   <Field
//                     type="radio"
//                     name="role"
//                     value="teacher"
//                     onChange={() => setRole("teacher")}
//                     defaultChecked
//                     className="accent-[#26A592] cursor-pointer"
//                   />
//                   Teacher
//                 </label>

//                 <label className="flex flex-row items-center gap-2">
//                   <Field
//                     type="radio"
//                     name="role"
//                     value="student"
//                     onChange={() => setRole("student")}
//                     className="accent-[#26A592] cursor-pointer"
//                   />
//                   Student
//                 </label>
//               </div>
//             </div>

//             <button
//               type="submit"
//               className={style.submitBtn}
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? "Logging in..." : "Login"}
//             </button>

//             <p className={style.formFooter}>
//               Don’t have an account?{" "}
//               <span className={style.link} onClick={() => navigate("/")}>
//                 Sign Up
//               </span>
//             </p>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );
// }

// export default TeacherLogin;

// ======================================================================================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import style from "./Login.module.css";

// Validation schema
const loginSchema = Yup.object().shape({
  email: Yup.string()
    .trim()
    .strict(true)
    .matches(
      /^(?!\s)([^\s@]+@[^\s@]+\.[A-Za-z]{2,})(?!\s)$/,
      "Enter a valid email"
    )
    .required("Email is required"),

  password: Yup.string()
    .trim()
    .strict(true)
    .matches(
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?!\s).{8,}$/,
      "Password must be strong"
    )
    .required("Password is required"),
});

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("teacher"); //  frontend only

  return (
    <div className={style.loginContainer}>
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={loginSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            // API route depends only on role
            const apiUrl =
              role === "teacher"
                ? "http://localhost:5000/teacher/login"
                : "http://localhost:5000/student/login";

            // Only send email + password (not role)
            const response = await axios.post(apiUrl, {
              email: values.email,
              password: values.password,
            });

            if (response.data.success) {
              if (role === "teacher") {
                localStorage.setItem("teacherToken", response.data.teacherToken);
                toast.success(response.data.message || "Login successful!");

                //  Teacher → Student Dashboard
                navigate("/dashboard");
              } else {
                localStorage.setItem("studentToken", response.data.studentToken);
                toast.success(response.data.message || "Login successful!");

                //  Student → Courses Dashboard
                navigate("/coursedashboard");
              }
            } else {
              toast.error(response.data.message || "Invalid credentials!");
            }
          } catch (error) {
            console.error(error.response?.data || error.message);
            toast.error(
              error.response?.data?.message || "Something went wrong!"
            );
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className={style.loginForm}>
            <h2 className={style.h2}>Login</h2>

            {/* Email */}
            <div>
              <Field
                type="email"
                name="email"
                placeholder="Enter Email"
                className={style.inputField}
              />
              <ErrorMessage
                name="email"
                component="p"
                className={style.errorTextLogin}
              />
            </div>

            {/* Password */}
            <div className={style.passwordWrapper}>
              <Field
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Password"
                className={style.inputField}
              />
              <span
                className={style.eyeIcon}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <ErrorMessage
              name="password"
              component="p"
              className={style.errorTextpass}
            />

            {/* Role Selection */}
            <div className={style.radioBtn}>
              <label>Login as:</label>
              <div className="roleGroup flex flex-row gap-6 mt-3 mb-3">
                <label className="flex flex-row items-center gap-2">
                  <input
                    type="radio"
                    name="role"
                    value="teacher"
                    checked={role === "teacher"}
                    onChange={() => setRole("teacher")}
                    className="accent-[#26A592] cursor-pointer"
                  />
                  Teacher
                </label>

                <label className="flex flex-row items-center gap-2">
                  <input
                    type="radio"
                    name="role"
                    value="student"
                    checked={role === "student"}
                    onChange={() => setRole("student")}
                    className="accent-[#26A592] cursor-pointer"
                  />
                  Student
                </label>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={style.submitBtn}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>

            <p className={style.formFooter}>
              Don’t have an account?{" "}
              <span className={style.link} onClick={() => navigate("/")}>
                Sign Up
              </span>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default Login;
