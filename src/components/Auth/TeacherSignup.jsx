// // import React, {useState} from 'react'
// // import "./Signup.css";

// // const Signup = () => {
// //    const [firstName, setFirstName] = useState("");
// //    const [lastName, setLastName] = useState("");
// //    const [email, setEmail] = useState("");
// //    const [password, setPassword] = useState("");
// //    const [conPassword, setConPassword] = useState("");
// //    const [formData, setFormData] = useState("");

// //    function handleFirstName(e) {
// //      setFirstName(e.target.value);
// //    }

// //    function handleLastName(e) {
// //      setLastName(e.target.value);
// //    }

// //    function handleEmail(e) {
// //      setEmail(e.target.value);
// //    }

// //    function handlePassword(e) {
// //      setPassword(e.target.value);
// //    }

// //    function handleConPassword(e) {
// //      setConPassword(e.target.value);
// //    }

// //    function handleSubmit(e) {
// //      e.preventDefault();

// //      const inputData = {
// //        First_Name: firstName,
// //        Last_Name: lastName,
// //        Email: email,
// //        Password: password,
// //        Confirm_Password: conPassword,
// //      };

// //      setFormData(inputData);

// //      console.log("Submitted Data:", inputData);
// //      alert("Form Submitted! Check console.");
// //    }

// //    return (
// //      <>
// //        <form onSubmit={handleSubmit}>
// //          <label>
// //            First Name:
// //            <input
// //              type="text"
// //              onChange={handleFirstName}
// //              className="input-field"
// //              placeholder="Enter First Name"
// //            />
// //          </label>

// //          <label>
// //            Last Name:
// //            <input
// //              type="text"
// //              onChange={handleLastName}
// //              className="input-field"
// //              placeholder="Enter Last Name"
// //            />
// //          </label>

// //          <label>
// //            Email:
// //            <input
// //              type="email"
// //              onChange={handleEmail}
// //              className="input-field"
// //              placeholder="Enter Email"
// //            />
// //          </label>

// //          <label>
// //            Password:
// //            <input
// //              type="password"
// //              onChange={handlePassword}
// //              className="input-field"
// //              placeholder="Enter Password"
// //            />
// //          </label>

// //          <label>
// //            Confirm Password:
// //            <input
// //              type="password"
// //              onChange={handleConPassword}
// //              className="input-field"
// //              placeholder="Re-enter Password"
// //            />
// //          </label>

// //          <input type="submit" className="submit-btn input-field" value="Submit" />
// //        </form>
// //      </>
// //    )};

// // export default Signup

// --------------------------------------------------------------------------------------------------------------------

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import toast from "react-hot-toast";
// import "./Signup.css";

// function Signup() {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);

//   // Validation Schema
//   const validationSchema = Yup.object({
//     name: Yup.string()
//       .matches(
//         /^(?! )[A-Za-z]+(?: [A-Za-z]+)?$/,
//         "Name must be alphabets only, 1 space allowed, no numbers, no leading space"
//       )
//       .min(3, "Name must be at least 3 characters")
//       .required("Name is required"),

//     email: Yup.string()
//       .matches(
//         /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//         "Enter a valid email (must contain @ and . without spaces)"
//       )
//       .required("Email is required"),

//     password: Yup.string()
//       .matches(
//         /^(?![\d!@#$%^&* ])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])(?!.*\s).{8,}$/,
//         "Password must be 8+ chars, include 1 uppercase, 1 number, 1 symbol, cannot start with number/symbol, no spaces"
//       )
//       .required("Password is required"),

//     confirmPassword: Yup.string()
//       .oneOf([Yup.ref("password"), null], "Passwords must match")
//       .required("Confirm Password is required"),
//   });

//   // Submit Handler
//   const handleSubmit = async (values, { setSubmitting }) => {
//     try {
//       const res = await axios.post("http://localhost:5000/users/signup", values);
//       if (res.data.success) {
//         toast.success("Signup Successful!");
//         navigate("/login");
//       } else {
//         toast.error(res.data.message || "Signup failed");
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Something went wrong");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Prevent leading space while typing
//   const handleInputChange = (e, setFieldValue) => {
//     const { name, value } = e.target;
//     if (value.startsWith(" ")) return;
//     setFieldValue(name, value);
//   };

//   return (
//     <div className="form-container">
//       <Formik
//         initialValues={{ name: "", email: "", password: "", confirmPassword: "" }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//         validateOnChange={true}   // Live Validation
//         validateOnBlur={true}
//       >
//         {({ isSubmitting, setFieldValue }) => (
//           <Form className="form-card">
//             <h2>Create Account</h2>

//             {/* Name */}
//             <Field
//               name="name"
//               placeholder="Full Name"
//               className="input-field"
//               onChange={(e) => handleInputChange(e, setFieldValue)}
//             />
//             <ErrorMessage name="name" component="p" className="error-text-signup" />

//             {/* Email */}
//             <Field
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               className="input-field"
//               onChange={(e) => handleInputChange(e, setFieldValue)}
//             />
//             <ErrorMessage name="email" component="p" className="error-text-signup" />

//             {/* Password */}
//             <Field
//               type={showPassword ? "text" : "password"}
//               name="password"
//               placeholder="Password"
//               className="input-field"
//               onChange={(e) => handleInputChange(e, setFieldValue)}
//             />
//             <ErrorMessage name="password" component="p" className="error-text-signup" />

//             {/* Confirm Password */}
//             <Field
//               type={showPassword ? "text" : "password"}
//               name="confirmPassword"
//               placeholder="Confirm Password"
//               className="input-field"
//               onChange={(e) => handleInputChange(e, setFieldValue)}
//             />
//             <ErrorMessage
//               name="confirmPassword"
//               component="p"
//               className="error-text-signup"
//             />

//             {/* Show Password Checkbox */}
//             <div className="show-password">
//               <input
//                 type="checkbox"
//                 checked={showPassword}
//                 onChange={() => setShowPassword(!showPassword)}
//                 style={{ accentColor: "#3b82f6" }}
//               />
//               <label> Show Password</label>
//             </div>

//             {/* Submit Button */}
//             <button type="submit" className="submit-btn" disabled={isSubmitting}>
//               {isSubmitting ? "Signing up..." : "Sign Up"}
//             </button>

//             <p className="form-footer">
//               Already have an account?{" "}
//               <span className="link" onClick={() => navigate("/login")}>
//                 Login
//               </span>
//             </p>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );
// }

// export default Signup;

// ==========================================================================================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import styles from "./TeacherSignup.module.css";

function TeacherSignup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Yup Validation
  const validationSchema = Yup.object({
    name: Yup.string()
      .matches(
        /^(?! )[A-Za-z]+( [A-Za-z]+)?$/,
        "Must be alphabets, 1 space between words, no numbers, no leading space"
      )
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),

    email: Yup.string()
      .matches(
        /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/,
        "Enter a valid email (like a@b.com, must have @ and dot, no spaces, 2 letters after dot)"
      )
      .required("Email is required"),

    password: Yup.string()
      .matches(
        /^(?!\s)(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/,
        "Password must be at least 8 characters, include 1 uppercase, 1 number, 1 symbol, and cannot start with space"
      )
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/teacher/signup",
        values
      );
      if (res.data.success) {
        toast.success("Signup Successful!");
        navigate("/login");
      } else {
        toast.error(res.data.message || "Signup failed");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  // Prevent leading space & block numbers in name
  const handleInputChange = (e, setFieldValue) => {
    const { name, value } = e.target;
    if (value.startsWith(" ")) return;
    if (name === "name" && /\d/.test(value)) return;
    setFieldValue(name, value);
  };

  return (
    <div className={styles.formContainer}>
      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, setFieldValue }) => (
          <Form className={styles.formCard}>
            <h2 className={styles.heading}>Create Account</h2>

            {/* Name */}
            <div className={styles.fieldWrapper}>
              <Field
                name="name"
                placeholder="Full Name"
                className={styles.inputField}
                onChange={(e) => handleInputChange(e, setFieldValue)}
              />
              <ErrorMessage
                name="name"
                component="div"
                className={styles.errorText}
              />
            </div>

            {/* Email */}
            <div className={styles.fieldWrapper}>
              <Field
                type="email"
                name="email"
                placeholder="Email Address"
                className={styles.inputField}
                onChange={(e) => handleInputChange(e, setFieldValue)}
              />
              <ErrorMessage
                name="email"
                component="div"
                className={styles.errorText}
              />
            </div>

            {/* Password */}
            <div className={`${styles.fieldWrapper} ${styles.passwordWrapper}`}>
              <Field
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                className={styles.inputField}
                onChange={(e) => handleInputChange(e, setFieldValue)}
              />
              <span
                className={styles.eyeIcon}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <ErrorMessage
              name="password"
              component="div"
              className={styles.errorTextPass}
            />

            {/* Confirm Password */}
            <div className={`${styles.fieldWrapper} ${styles.passwordWrapper}`}>
              <Field
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                className={styles.inputField}
                onChange={(e) => handleInputChange(e, setFieldValue)}
              />
              <span
                className={styles.eyeIcon}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <ErrorMessage
              name="confirmPassword"
              component="div"
              className={styles.errorTextPass}
            />

            {/* Submit */}
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing up..." : "Sign Up"}
            </button>

            <p className={styles.formFooter}>
              Already have an account?{" "}
              <span className={styles.link} onClick={() => navigate("/login")}>
                Login
              </span>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default TeacherSignup;
