// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import toast from "react-hot-toast";
// import styles from "./Dashboard.module.css";

// // Course Validation
// const validationSchema = Yup.object().shape({
//   courseName: Yup.string().trim().required("Course name is required"),
//   courseCode: Yup.string().trim().required("Course code is required"),
//   description: Yup.string().trim().required("Description is required"),
// });

// const CoursesDashboard = () => {

//   const [courses, setCourses] = useState([]);
//   const [editCourse, setEditCourse] = useState(null);

//   const studentToken = localStorage.getItem("studentToken");

//   // console.log("Student Token======>:", studentToken);  // Debugging line

//   const getAuthHeaders = () => {
//     return {
//       headers: {
//         Authorization: `Bearer ${studentToken}`,
//       },
//     };
//   };

//   // Fetch Courses
//   const fetchCourses = async () => {
//     if (!studentToken) return;
//     try {
//       const res = await axios.get(
//         "http://localhost:5000/course/get",
//         getAuthHeaders()
//       );
//       setCourses(res.data.courses || []);
//     } catch (err) {
//       console.error(err);
//       toast.error("Error fetching courses");
//     }
//   };

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   // Add or Update Course
//   const handleSubmit = async (values, { resetForm }) => {
//     if (!studentToken) {
//       toast.error("Please login as Student first!");
//       return;
//     }

//     try {
//       if (editCourse) {
//         // UPDATE by courseName
//         await axios.put(
//           `http://localhost:5000/course/update/${editCourse.courseName}`,
//           { ...values },
//           getAuthHeaders()
//         );
//         toast.success("Course updated successfully!");
//         setEditCourse(null);
//       } else {
//         // CREATE Course
//         await axios.post(
//           "http://localhost:5000/course/create",
//           { ...values },
//           getAuthHeaders()
//         );
//         toast.success("Course created successfully!");
//       }

//       resetForm();
//       fetchCourses();
//     } catch (err) {
//       console.log("Student Token======>No:")
//       toast.error(err.response?.data?.message || "Error saving course");
//     }
//   };

//   // DELETE Course by name
//   const handleDelete = async (courseName) => {
//     const confirmDelete = window.confirm(
//       `Are you sure you want to delete "${courseName}"?`
//     );
//     if (!confirmDelete) return;

//     try {
//       await axios.delete(
//         `http://localhost:5000/course/delete/${courseName}`,
//         getAuthHeaders()
//       );
//       toast.success("Course deleted successfully");
//       fetchCourses();
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Error deleting course");
//     }
//   };

//   const handleEdit = (course) => {
//     setEditCourse(course);
//   };

//   return (
//     <div className={styles.container}>
//       <Formik
//         enableReinitialize
//         initialValues={{
//           courseName: editCourse?.courseName || "",
//           courseCode: editCourse?.courseCode || "",
//           description: editCourse?.description || "",
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         <Form className={styles.form}>
//           <h3 className={styles.heading}>
//             {editCourse ? "Edit Course" : "Add Course"}
//           </h3>

//           <label className={styles.label}>Course Name</label>
//           <Field
//             type="text"
//             name="courseName"
//             placeholder="Enter Course Name"
//             className={styles.input}
//           />
//           <ErrorMessage
//             name="courseName"
//             component="div"
//             className={styles.error}
//           />

//           <label className={styles.label}>Course Code</label>
//           <Field
//             type="text"
//             name="courseCode"
//             placeholder="Enter Course Code"
//             className={styles.input}
//           />
//           <ErrorMessage
//             name="courseCode"
//             component="div"
//             className={styles.error}
//           />

//           <label className={styles.label}>Description</label>
//           <Field
//             as="textarea"
//             name="description"
//             placeholder="Enter Description"
//             className={styles.input}
//           />
//           <ErrorMessage
//             name="description"
//             component="div"
//             className={styles.error}
//           />

//           <button type="submit" className={styles.button}>
//             {editCourse ? "Update" : "Submit"}
//           </button>
//           {editCourse && (
//             <button
//               type="button"
//               className={styles.cancelBtn}
//               onClick={() => setEditCourse(null)}
//             >
//               Cancel
//             </button>
//           )}
//         </Form>
//       </Formik>

//       {/* Courses Table */}
//       <table className={styles.table}>
//         <thead>
//           <tr>
//             <th>Course Name</th>
//             <th>Course Code</th>
//             <th>Description</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {courses.length === 0 && (
//             <tr>
//               <td colSpan={4} style={{ textAlign: "center" }}>
//                 No courses found
//               </td>
//             </tr>
//           )}
//           {courses.map((course) => (
//             <tr key={course._id}>
//               <td>{course.courseName}</td>
//               <td>{course.courseCode}</td>
//               <td>{course.description}</td>
//               <td>
//                 <button
//                   className={styles.editBtn}
//                   onClick={() => handleEdit(course)}
//                 >
//                   Edit
//                 </button>
//                 <button
//                   className={styles.deleteBtn}
//                   onClick={() => handleDelete(course.courseName)}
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

// export default CoursesDashboard;
// -----------------------------------------------------------------------------------------------------------


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import styles from "./Dashboard.module.css";

// Validation schema
const validationSchema = Yup.object().shape({
  courseName: Yup.string().trim().required("Course name is required"),
  courseCode: Yup.string().trim().required("Course code is required"),
  creditHours: Yup.number()
    .typeError("Credit hours must be a number")
    .positive("Must be positive")
    .required("Credit hours are required"),
});

const CoursesDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [editCourse, setEditCourse] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchFilters, setSearchFilters] = useState({
    courseName: "",
    courseCode: "",
    creditHours: "",
  });

  const studentToken = localStorage.getItem("studentToken");

  const getAuthHeaders = () => ({
    headers: {
      Authorization: `Bearer ${studentToken}`,
    },
  });

  // Fetch Courses with pagination
  const fetchCourses = async (page = 1) => {
    if (!studentToken) return;
    try {
      const res = await axios.get(
        `http://localhost:5000/course/get?page=${page}&limit=5`,
        getAuthHeaders()
      );

      setCourses(res.data.courses || []);
      setTotalPages(res.data.totalPages || 1);
      setCurrentPage(res.data.currentPage || 1);
    } catch (err) {
      console.error(err);
      toast.error("Error fetching courses");
    }
  };

  useEffect(() => {
    fetchCourses(currentPage);
  }, [currentPage]);

  // Add or Update Course
  const handleSubmit = async (values, { resetForm }) => {
    if (!studentToken) {
      toast.error("Please login as Student first!");
      return;
    }

    try {
      if (editCourse) {
        await axios.put(
          `http://localhost:5000/course/update/${editCourse.courseName}`,
          { ...values },
          getAuthHeaders()
        );
        toast.success("Course updated successfully!");
        setEditCourse(null);
      } else {
        await axios.post(
          "http://localhost:5000/course/create",
          { ...values },
          getAuthHeaders()
        );
        toast.success("Course created successfully!");
      }

      resetForm();
      fetchCourses(currentPage);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error saving course");
    }
  };

  // DELETE Course
  const handleDelete = async (courseName) => {
    if (!window.confirm(`Are you sure you want to delete "${courseName}"?`))
      return;

    try {
      await axios.delete(
        `http://localhost:5000/course/delete/${courseName}`,
        getAuthHeaders()
      );
      toast.success("Course deleted successfully");

      if (courses.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      } else {
        fetchCourses(currentPage);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Error deleting course");
    }
  };

  const handleEdit = (course) => {
    setEditCourse(course);
  };

  // Column-wise filters
  const filteredCourses = courses.filter((course) => {
    let isMatch = true;

    if (searchFilters.courseName) {
      isMatch =
        isMatch &&
        course.courseName
          .toLowerCase()
          .includes(searchFilters.courseName.toLowerCase());
    }
    if (searchFilters.courseCode) {
      isMatch =
        isMatch &&
        course.courseCode
          .toLowerCase()
          .includes(searchFilters.courseCode.toLowerCase());
    }
    if (searchFilters.creditHours) {
      isMatch =
        isMatch &&
        String(course.creditHours).includes(searchFilters.creditHours);
    }

    return isMatch;
  });

  return (
    <div className={styles.container}>
      {/* Add/Edit Form */}
      <Formik
        enableReinitialize
        initialValues={{
          courseName: editCourse?.courseName || "",
          courseCode: editCourse?.courseCode || "",
          creditHours: editCourse?.creditHours || "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className={styles.form}>
          <h3 className={styles.heading}>
            {editCourse ? "Edit Course" : "Add Course"}
          </h3>

          <label className={styles.label}>Course Name</label>
          <Field
            type="text"
            name="courseName"
            placeholder="Enter Course Name"
            className={styles.input}
          />
          <ErrorMessage
            name="courseName"
            component="div"
            className={styles.error}
          />

          <label className={styles.label}>Course Code</label>
          <Field
            type="text"
            name="courseCode"
            placeholder="Enter Course Code"
            className={styles.input}
          />
          <ErrorMessage
            name="courseCode"
            component="div"
            className={styles.error}
          />

          <label className={styles.label}>Credit Hours</label>
          <Field
            type="number"
            name="creditHours"
            placeholder="Enter Credit Hours"
            className={styles.input}
          />
          <ErrorMessage
            name="creditHours"
            component="div"
            className={styles.error}
          />

          <button type="submit" className={styles.button}>
            {editCourse ? "Update" : "Submit"}
          </button>
          {editCourse && (
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={() => setEditCourse(null)}
            >
              Cancel
            </button>
          )}
        </Form>
      </Formik>

      {/* Courses Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>
              Course Name
              <input
                type="text"
                placeholder="Search Name"
                className={styles.searchInput}
                value={searchFilters.courseName}
                onChange={(e) =>
                  setSearchFilters({
                    ...searchFilters,
                    courseName: e.target.value,
                  })
                }
              />
            </th>
            <th>
              Course Code
              <input
                type="text"
                placeholder="Search Code"
                className={styles.searchInput}
                value={searchFilters.courseCode}
                onChange={(e) =>
                  setSearchFilters({
                    ...searchFilters,
                    courseCode: e.target.value,
                  })
                }
              />
            </th>
            <th>
              Credit Hours
              <input
                type="text"
                placeholder="Search Hours"
                className={styles.searchInput}
                value={searchFilters.creditHours}
                onChange={(e) =>
                  setSearchFilters({
                    ...searchFilters,
                    creditHours: e.target.value,
                  })
                }
              />
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCourses.length === 0 && (
            <tr>
              <td colSpan={4} style={{ textAlign: "center" }}>
                No courses found
              </td>
            </tr>
          )}
          {filteredCourses.map((course) => (
            <tr key={course._id}>
              <td>{course.courseName}</td>
              <td>{course.courseCode}</td>
              <td>{course.creditHours}</td>
              <td>
                <div className={styles.actionButtons}>
                  <button
                    className={styles.editBtn}
                    onClick={() => handleEdit(course)}
                  >
                    Edit
                  </button>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => handleDelete(course.courseName)}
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

export default CoursesDashboard;
