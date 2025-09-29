// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import toast from "react-hot-toast";
// import styles from "./Dashboard.module.css";

// const validationSchema = Yup.object().shape({
//   name: Yup.string().required("Name is required"),
//   email: Yup.string().email("Invalid email").required("Email is required"),
//   age: Yup.number()
//     .typeError("Age must be a number")
//     .required("Age is required")
//     .positive("Age must be positive"),
//   course: Yup.string().required("Course is required"),
// });

// const Dashboard = () => {
//   const [students, setStudents] = useState([]);
//   const [editStudent, setEditStudent] = useState(null);

//   const teacherToken = localStorage.getItem("teacherToken");

//   const getAuthHeaders = () => {
//     const token = localStorage.getItem("teacherToken");
//     return {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     };
//   };

//   // Fetch students for logged-in teacher
//   const fetchStudents = async () => {
//     const teacherToken = localStorage.getItem("teacherToken");
//     console.log("Teacher Token:", teacherToken); // Debugging line
//     if (!teacherToken) return;
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/student/get?teacherId`,
//         getAuthHeaders()
//       );
//       setStudents(res.data.students || []);
//     } catch (err) {
//       console.error(err);
//       toast.error("Error fetching students");
//     }
//   };

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   // Add or Update student
//   const handleSubmit = async (values, { resetForm }) => {
//     console.log("1"); // DEBUG: log form values
//     if (!teacherToken) {
//       toast.error("Please login as Teacher first!");
//       return;
//     }
//     console.log("2");
//     try {
//       if (editStudent) {
//         // console.log("3");
//         // DEBUG: check what data we are sending
//         // console.log({
//         //   name: values.name,
//         //   age: values.age,
//         //   course: values.course,
//         //   email: editStudent.email,
//         //   teacherId,
//         // });
//         // console.log("4");

//         // UPDATE student
//         await axios.put(
//           "http://localhost:5000/student/update",
//           getAuthHeaders(),
//           {
//             name: values.name,
//             age: values.age,
//             course: values.course,
//             email: editStudent.email, // email mandatory to identify student
//             teacherId,
//           }
//         );
//         // console.log("5");
//         toast.success("Student updated successfully!");
//         // console.log("6");
//         setEditStudent(null);
//       } else {
//         console.log("3");
//         // CREATE student
//         await axios.post(
//           "http://localhost:5000/student/signup",
//           {
//             ...values,
//           },
//           getAuthHeaders()
//         );
//         console.log("4");
//         toast.success("Student created successfully!");
//       }

//       resetForm();
//       fetchStudents();
//     } catch (err) {
//       // console.log("in cATCJH===>", err.message)
//       console.log("5");
//       console.error(err);
//       toast.error(err.response?.data?.message || "Error saving student");
//     }
//   };

//   // DELETE student
//   const handleDelete = async (email) => {
//     // console.log("1");
//     if (!teacherId) return;
//     // console.log("2");
//     const confirmDelete = window.confirm(
//       `Are you sure you want to delete student ${email}?`
//     );
//     if (!confirmDelete) return;
//     // console.log("3");
//     try {
//       await axios.delete(
//         `http://localhost:5000/student/delete?email=${email}&teacherId=${teacherId}`,
//         getAuthHeaders()
//       );
//       toast.success("Student deleted successfully");
//       // console.log("4");
//       fetchStudents();
//     } catch (err) {
//       // console.log("5");
//       console.error(err);
//       toast.error("Error deleting student");
//     }
//   };

//   const handleEdit = (student) => {
//     setEditStudent(student);
//   };

//   return (
//     <div className={styles.container}>
//       <Formik
//         enableReinitialize
//         initialValues={{
//           name: editStudent?.name || "",
//           email: editStudent?.email || "",
//           age: editStudent?.age || "",
//           course: editStudent?.course || "",
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         <Form className={styles.form}>
//           <h3 className={styles.heading}>
//             {editStudent ? "Edit Student" : "Add Student"}
//           </h3>

//           <label className={styles.label}>Name</label>
//           <Field
//             type="text"
//             name="name"
//             placeholder="Enter Name"
//             className={styles.input}
//           />
//           <ErrorMessage name="name" component="div" className={styles.error} />

//           <label className={styles.label}>Email</label>
//           <Field
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             className={styles.input}
//             disabled={!!editStudent} // prevent editing email on update
//           />
//           <ErrorMessage name="email" component="div" className={styles.error} />

//           <label className={styles.label}>Course</label>
//           <Field
//             type="text"
//             name="course"
//             placeholder="Enter Course"
//             className={styles.input}
//           />
//           <ErrorMessage
//             name="course"
//             component="div"
//             className={styles.error}
//           />

//           <label className={styles.label}>Age</label>
//           <Field
//             type="number"
//             name="age"
//             placeholder="Enter Age"
//             className={styles.input}
//           />
//           <ErrorMessage name="age" component="div" className={styles.error} />

//           <button type="submit" className={styles.button}>
//             {editStudent ? "Update" : "Submit"}
//           </button>
//           {editStudent && (
//             <button
//               type="button"
//               className={styles.cancelBtn}
//               onClick={() => setEditStudent(null)}
//             >
//               Cancel
//             </button>
//           )}
//         </Form>
//       </Formik>

//       {/* <h1 className="text-3xl font-bold bg-[#1da1f2] underline p-4 my-4 text-white">
//       Hello world!
//     </h1> */}

//       {/* Students Table */}
//       <table className={styles.table}>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Course</th>
//             <th>Age</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.length === 0 && (
//             <tr>
//               <td colSpan={5} style={{ textAlign: "center" }}>
//                 No students found
//               </td>
//             </tr>
//           )}
//           {students.map((student) => (
//             <tr key={student._id}>
//               <td>{student.name}</td>
//               <td>{student.email}</td>
//               <td>{student.course}</td>
//               <td>{student.age}</td>
//               <td>
//                 <button
//                   className={styles.editBtn}
//                   onClick={() => handleEdit(student)}
//                 >
//                   Edit
//                 </button>
//                 <button
//                   className={styles.deleteBtn}
//                   onClick={() => handleDelete(student.email)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Dashboard;

// =============================================================================

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import toast from "react-hot-toast";
// import styles from "./Dashboard.module.css";

// const validationSchema = Yup.object().shape({
//   name: Yup.string().required("Name is required"),
//   email: Yup.string().email("Invalid email").required("Email is required"),
//   age: Yup.number()
//     .typeError("Age must be a number")
//     .required("Age is required")
//     .positive("Age must be positive"),
//   course: Yup.string().required("Course is required"),
// });

// const Dashboard = () => {
//   const [students, setStudents] = useState([]);
//   const [editStudent, setEditStudent] = useState(null);

//   const teacherToken = localStorage.getItem("teacherToken");

//   // console.log("teacherToken", teacherToken) // console for debug

//   const getAuthHeaders = () => {

//     return {
//       headers: {
//         Authorization: `Bearer ${teacherToken}`,
//       },
//     };
//   };

//   // Fetch students for logged-in teacher
//   const fetchStudents = async () => {
//     if (!teacherToken) return;
//     try {
//       const res = await axios.get("http://localhost:5000/student/get", getAuthHeaders());
//       setStudents(res.data.students || []);
//     } catch (err) {
//       console.error(err);
//       toast.error("Error fetching students");
//     }
//   };

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   // Add or Update student
//   const handleSubmit = async (values, { resetForm }) => {
//     if (!teacherToken) {

//       console.log("No teacher token found", teacherToken);  // console for debug
//       toast.error("Please login as Teacher first!");
//       return;
//     }

//     try {
//       if (editStudent) {
//         // UPDATE student (id se update karenge)
//         await axios.put(
//           `http://localhost:5000/student/update`,
//           {
//             name: values.name,
//             email: values.email, // email mandatory to identify student
//             age: values.age,
//             course: values.course,
//           },
//           getAuthHeaders()
//         );
//         toast.success("Student updated successfully!");
//         setEditStudent(null);
//       } else {
//         // CREATE student
//         await axios.post(
//           "http://localhost:5000/student/signup",
//           { ...values },
//           getAuthHeaders()
//         );
//         console.log("catch======>", 1)  // console for debug
//         toast.success("Student created successfully!");
//       }

//       resetForm();
//       fetchStudents();
//     } catch (err) {
//       console.log("catch======>", 2) // console for debug
//       console.error(err);
//       toast.error(err.response?.data?.message || "Error saving student");
//     }
//   };

//   // DELETE student
//   const handleDelete = async (email) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this student?");
//     if (!confirmDelete) return;

//     try {
//       await axios.delete(`http://localhost:5000/student/delete/${email}`, getAuthHeaders());
//       toast.success("Student deleted successfully");
//       fetchStudents();
//     } catch (err) {
//       console.error(err);
//       toast.error("Error deleting student");
//     }
//   };

//   const handleEdit = (student) => {
//     setEditStudent(student);
//   };

//   return (
//     <div className={styles.container}>
//       <Formik
//         enableReinitialize
//         initialValues={{
//           name: editStudent?.name || "",
//           email: editStudent?.email || "",
//           age: editStudent?.age || "",
//           course: editStudent?.course || "",
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         <Form className={styles.form}>
//           <h3 className={styles.heading}>
//             {editStudent ? "Edit Student" : "Add Student"}
//           </h3>

//           <label className={styles.label}>Name</label>
//           <Field type="text" name="name" placeholder="Enter Name" className={styles.input} />
//           <ErrorMessage name="name" component="div" className={styles.error} />

//           <label className={styles.label}>Email</label>
//           <Field
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             className={styles.input}
//             disabled={!!editStudent}
//           />
//           <ErrorMessage name="email" component="div" className={styles.error} />

//           <label className={styles.label}>Course</label>
//           <Field type="text" name="course" placeholder="Enter Course" className={styles.input} />
//           <ErrorMessage name="course" component="div" className={styles.error} />

//           <label className={styles.label}>Age</label>
//           <Field type="number" name="age" placeholder="Enter Age" className={styles.input} />
//           <ErrorMessage name="age" component="div" className={styles.error} />

//           <button type="submit" className={styles.button}>
//             {editStudent ? "Update" : "Submit"}
//           </button>
//           {editStudent && (
//             <button
//               type="button"
//               className={styles.cancelBtn}
//               onClick={() => setEditStudent(null)}
//             >
//               Cancel
//             </button>
//           )}
//         </Form>
//       </Formik>

//       {/* Students Table */}
//       <table className={styles.table}>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Course</th>
//             <th>Age</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.length === 0 && (
//             <tr>
//               <td colSpan={5} style={{ textAlign: "center" }}>
//                 No students found
//               </td>
//             </tr>
//           )}
//           {students.map((student) => (
//             <tr key={student._id}>
//               <td>{student.name}</td>
//               <td>{student.email}</td>
//               <td>{student.course}</td>
//               <td>{student.age}</td>
//               <td>
//                 <button className={styles.editBtn} onClick={() => handleEdit(student)}>
//                   Edit
//                 </button>
//                 <button className={styles.deleteBtn} onClick={() => handleDelete(student.email)}>
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Dashboard;
// ========================================================================================================================
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import toast from "react-hot-toast";
// import styles from "./Dashboard.module.css";

// // Validation schema
// const validationSchema = Yup.object().shape({
//   name: Yup.string().required("Name is required"),
//   email: Yup.string().email("Invalid email").required("Email is required"),
//   dob: Yup.date()
//     .required("Date of Birth is required")
//     .max(new Date(), "DOB cannot be in the future"),
//   course: Yup.string().required("Course is required"),
// });

// const Dashboard = () => {
//   const [students, setStudents] = useState([]);
//   const [editStudent, setEditStudent] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   const teacherToken = localStorage.getItem("teacherToken");

//   const getAuthHeaders = () => ({
//     headers: { Authorization: `Bearer ${teacherToken}` },
//   });

//   // Fetch students with pagination
//   const fetchStudents = async (page = 1) => {
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/student/get?page=${page}&limit=5`,
//         getAuthHeaders()
//       );
//       setStudents(res.data.students);
//       setCurrentPage(res.data.currentPage);
//       setTotalPages(res.data.totalPages);
//     } catch (err) {
//       toast.error("Error fetching students");
//     }
//   };

//   useEffect(() => {
//     fetchStudents(currentPage);
//   }, [currentPage]);

//   // Add or Update student
//   const handleSubmit = async (values, { resetForm }) => {
//     if (!teacherToken) {
//       toast.error("Please login as Teacher first!");
//       return;
//     }

//     try {
//       if (editStudent) {
//         await axios.put(
//           `http://localhost:5000/student/update`,
//           { ...values },
//           getAuthHeaders()
//         );
//         toast.success("Student updated successfully!");
//         setEditStudent(null);
//       } else {
//         await axios.post(
//           "http://localhost:5000/student/signup",
//           { ...values },
//           getAuthHeaders()
//         );
//         toast.success("Student created successfully!");
//       }

//       resetForm();
//       fetchStudents(currentPage);
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Error saving student");
//     }
//   };

//   // Delete student
//   const handleDelete = async (email) => {
//     if (!window.confirm("Are you sure you want to delete this student?"))
//       return;

//     try {
//       await axios.delete(
//         `http://localhost:5000/student/delete/${email}`,
//         getAuthHeaders()
//       );
//       toast.success("Student deleted successfully");
//       if (students.length === 1 && currentPage > 1) {
//         setCurrentPage(currentPage - 1);
//       } else {
//         fetchStudents(currentPage);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Error deleting student");
//     }
//   };

//   const handleEdit = (student) => {
//     setEditStudent(student);
//   };

//   return (
//     <div className={styles.container}>
//       <Formik
//         enableReinitialize
//         initialValues={{
//           name: editStudent?.name || "",
//           email: editStudent?.email || "",
//           dob: editStudent?.dob ? editStudent.dob.split("T")[0] : "",
//           course: editStudent?.course || "",
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         <Form className={styles.form}>
//           <h3 className={styles.heading}>
//             {editStudent ? "Edit Student" : "Add Student"}
//           </h3>

//           <label className={styles.label}>Name</label>
//           <Field
//             type="text"
//             name="name"
//             placeholder="Enter Name"
//             className={styles.input}
//           />
//           <ErrorMessage name="name" component="div" className={styles.error} />

//           <label className={styles.label}>Email</label>
//           <Field
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             className={styles.input}
//             disabled={!!editStudent}
//           />
//           <ErrorMessage name="email" component="div" className={styles.error} />

//           <label className={styles.label}>Course</label>
//           <Field
//             type="text"
//             name="course"
//             placeholder="Enter Course"
//             className={styles.input}
//           />
//           <ErrorMessage
//             name="course"
//             component="div"
//             className={styles.error}
//           />

//           <label className={styles.label}>Date of Birth</label>
//           <Field type="date" name="dob" className={styles.input} />
//           <ErrorMessage name="dob" component="div" className={styles.error} />

//           <button type="submit" className={styles.button}>
//             {editStudent ? "Update" : "Submit"}
//           </button>
//           {editStudent && (
//             <button
//               type="button"
//               className={styles.cancelBtn}
//               onClick={() => setEditStudent(null)}
//             >
//               Cancel
//             </button>
//           )}
//         </Form>
//       </Formik>

//       {/* Students Table */}
//       <table className={styles.table}>
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Course</th>
//             <th>DOB</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.length === 0 && (
//             <tr>
//               <td colSpan={5} style={{ textAlign: "center" }}>
//                 No students found
//               </td>
//             </tr>
//           )}
//           {students.map((student) => (
//             <tr key={student._id}>
//               <td>{student.name}</td>
//               <td>{student.email}</td>
//               <td>{student.course}</td>
//               <td>{student.dob ? student.dob.split("T")[0] : ""}</td>
//               <td>
//                 <div className={styles.actionButtons}>
//                   <button
//                     className={styles.editBtn}
//                     onClick={() => handleEdit(student)}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     className={styles.deleteBtn}
//                     onClick={() => handleDelete(student.email)}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Pagination */}
//       <div className={styles.pagination}>
//         <button
//           className={styles.pageButton}
//           disabled={currentPage === 1}
//           onClick={() => setCurrentPage(currentPage - 1)}
//         >
//           Previous
//         </button>

//         {Array.from({ length: totalPages }, (_, i) => (
//           <button
//             key={i + 1}
//             className={`${styles.pageButton} ${
//               currentPage === i + 1 ? styles.activePage : ""
//             }`}
//             onClick={() => setCurrentPage(i + 1)}
//           >
//             {i + 1}
//           </button>
//         ))}

//         <button
//           className={styles.pageButton}
//           disabled={currentPage === totalPages}
//           onClick={() => setCurrentPage(currentPage + 1)}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
// ================================================================================================

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import styles from "./Dashboard.module.css";

// Validation schema
const validationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  dob: Yup.date()
    .required("Date of Birth is required")
    .max(new Date(), "DOB cannot be in the future"),
  course: Yup.string().required("Course is required"),
});

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchFilters, setSearchFilters] = useState({
    name: "",
    email: "",
    course: "",
    dob: "",
  });

  const teacherToken = localStorage.getItem("teacherToken");

  const getAuthHeaders = () => ({
    headers: { Authorization: `Bearer ${teacherToken}` },
  });

  // Fetch students with pagination
  const fetchStudents = async (page = 1) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/student/get?page=${page}&limit=5`,
        getAuthHeaders()
      );
      setStudents(res.data.students);
      setCurrentPage(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      toast.error("Error fetching students");
    }
  };

  useEffect(() => {
    fetchStudents(currentPage);
  }, [currentPage]);

  // Add or Update student
  const handleSubmit = async (values, { resetForm }) => {
    if (!teacherToken) {
      toast.error("Please login as Teacher first!");
      return;
    }

    try {
      if (editStudent) {
        await axios.put(
          `http://localhost:5000/student/update`,
          { ...values },
          getAuthHeaders()
        );
        toast.success("Student updated successfully!");
        setEditStudent(null);
      } else {
        await axios.post(
          "http://localhost:5000/student/signup",
          { ...values },
          getAuthHeaders()
        );
        toast.success("Student created successfully!");
      }

      resetForm();
      fetchStudents(currentPage);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error saving student");
    }
  };

  // Delete student
  const handleDelete = async (email) => {
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;

    try {
      await axios.delete(
        `http://localhost:5000/student/delete/${email}`,
        getAuthHeaders()
      );
      toast.success("Student deleted successfully");
      if (students.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      } else {
        fetchStudents(currentPage);
      }
    } catch (err) {
      console.error(err);
      toast.error("Error deleting student");
    }
  };

  const handleEdit = (student) => {
    setEditStudent(student);
  };

  // ✅ Column-wise filtering
  const filteredStudents = students.filter((student) => {
    let isMatch = true;

    if (searchFilters.name) {
      isMatch =
        isMatch &&
        student.name.toLowerCase().includes(searchFilters.name.toLowerCase());
    }
    if (searchFilters.email) {
      isMatch =
        isMatch &&
        student.email.toLowerCase().includes(searchFilters.email.toLowerCase());
    }
    if (searchFilters.course) {
      isMatch =
        isMatch &&
        student.course.toLowerCase().includes(searchFilters.course.toLowerCase());
    }
    if (searchFilters.dob) {
      isMatch =
        isMatch &&
        student.dob &&
        student.dob.split("T")[0].includes(searchFilters.dob);
    }

    return isMatch;
  });

  return (
    <div className={styles.container}>
      <Formik
        enableReinitialize
        initialValues={{
          name: editStudent?.name || "",
          email: editStudent?.email || "",
          dob: editStudent?.dob ? editStudent.dob.split("T")[0] : "",
          course: editStudent?.course || "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className={styles.form}>
          <h3 className={styles.heading}>
            {editStudent ? "Edit Student" : "Add Student"}
          </h3>

          <label className={styles.label}>Name</label>
          <Field
            type="text"
            name="name"
            placeholder="Enter Name"
            className={styles.input}
          />
          <ErrorMessage name="name" component="div" className={styles.error} />

          <label className={styles.label}>Email</label>
          <Field
            type="email"
            name="email"
            placeholder="Enter Email"
            className={styles.input}
            disabled={!!editStudent}
          />
          <ErrorMessage name="email" component="div" className={styles.error} />

          <label className={styles.label}>Course</label>
          <Field
            type="text"
            name="course"
            placeholder="Enter Course"
            className={styles.input}
          />
          <ErrorMessage
            name="course"
            component="div"
            className={styles.error}
          />

          <label className={styles.label}>Date of Birth</label>
          <Field type="date" name="dob" className={styles.input} />
          <ErrorMessage name="dob" component="div" className={styles.error} />

          <button type="submit" className={styles.button}>
            {editStudent ? "Update" : "Submit"}
          </button>
          {editStudent && (
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={() => setEditStudent(null)}
            >
              Cancel
            </button>
          )}
        </Form>
      </Formik>

      {/* Students Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>
              Name
              <input
                type="text"
                placeholder="Search Name"
                className={styles.searchInput}
                value={searchFilters.name}
                onChange={(e) =>
                  setSearchFilters({ ...searchFilters, name: e.target.value })
                }
              />
            </th>
            <th>
              Email
              <input
                type="text"
                placeholder="Search Email"
                className={styles.searchInput}
                value={searchFilters.email}
                onChange={(e) =>
                  setSearchFilters({ ...searchFilters, email: e.target.value })
                }
              />
            </th>
            <th>
              Course
              <input
                type="text"
                placeholder="Search Course"
                className={styles.searchInput}
                value={searchFilters.course}
                onChange={(e) =>
                  setSearchFilters({ ...searchFilters, course: e.target.value })
                }
              />
            </th>
            <th>
              DOB
              <input
                type="date"
                className={styles.searchInput}
                value={searchFilters.dob}
                onChange={(e) =>
                  setSearchFilters({ ...searchFilters, dob: e.target.value })
                }
              />
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                No students found
              </td>
            </tr>
          )}
          {filteredStudents.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.dob ? student.dob.split("T")[0] : ""}</td>
              <td>
                <div className={styles.actionButtons}>
                  <button
                    className={styles.editBtn}
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => handleDelete(student.email)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className={styles.pagination}>
        <button
          className={styles.pageButton}
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={`${styles.pageButton} ${
              currentPage === i + 1 ? styles.activePage : ""
            }`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className={styles.pageButton}
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
