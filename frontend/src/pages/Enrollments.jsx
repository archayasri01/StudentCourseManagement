
import { useEffect, useState } from "react";
import api from "../services/api";

function Enrollments() {
    const [enrollments, setEnrollments] = useState([]);
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);

    const [studentId, setStudentId] = useState("");
    const [courseId, setCourseId] = useState("");
    const [message, setMessage] = useState("");

    const loadData = async () => {
        try {
            const [enrollmentResponse, studentResponse, courseResponse] =
                await Promise.all([
                    api.get("/api/enrollments"),
                    api.get("/api/students"),
                    api.get("/api/courses")
                ]);

            setEnrollments(enrollmentResponse.data);
            setStudents(studentResponse.data);
            setCourses(courseResponse.data);
        } catch (error) {
            setMessage("Unable to load enrollment data.");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleEnroll = async (e) => {
        e.preventDefault();

        try {
            await api.post(
                `/api/enrollments/student/${studentId}/course/${courseId}`
            );

            setMessage("Student enrolled successfully!");
            setStudentId("");
            setCourseId("");

            loadData();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to enroll student."
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this enrollment?")) {
            return;
        }

        try {
            await api.delete(`/api/enrollments/${id}`);

            setMessage("Enrollment deleted successfully!");
            loadData();
        } catch (error) {
            setMessage("Unable to delete enrollment.");
        }
    };

    return (
        <div className="enrollments-page">

            <header className="enrollments-header">
                <h1>Enrollment Management</h1>
                <p>Connect students with their selected courses</p>
            </header>

            <section className="enrollments-form-card">
                <h2>Enroll Student in Course</h2>

                <form className="enrollments-form" onSubmit={handleEnroll}>

                    <div className="enrollment-field">
                        <label>Select Student</label>

                        <select
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                            required
                        >
                            <option value="">Choose Student</option>

                            {students.map((student) => (
                                <option key={student.id} value={student.id}>
                                    {student.name} - {student.email}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="enrollment-field">
                        <label>Select Course</label>

                        <select
                            value={courseId}
                            onChange={(e) => setCourseId(e.target.value)}
                            required
                        >
                            <option value="">Choose Course</option>

                            {courses.map((course) => (
                                <option key={course.id} value={course.id}>
                                    {course.courseName} ({course.courseCode})
                                </option>
                            ))}
                        </select>
                    </div>

                    <button type="submit" className="enrollments-submit">
                        Enroll Student
                    </button>

                </form>

                {message && (
                    <p className="enrollments-message">{message}</p>
                )}
            </section>

            <section className="enrollments-list-card">
                <h2>Enrollment List</h2>

                <div className="enrollments-table-wrapper">
                    <table className="enrollments-table">
                        <thead>
                            <tr>
                                <th>Enrollment ID</th>
                                <th>Student Name</th>
                                <th>Student Email</th>
                                <th>Course Name</th>
                                <th>Course Code</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {enrollments.length === 0 ? (
                                <tr>
                                    <td colSpan="6">No enrollments available.</td>
                                </tr>
                            ) : (
                                enrollments.map((enrollment) => (
                                    <tr key={enrollment.id}>
                                        <td>{enrollment.id}</td>
                                        <td>{enrollment.student?.name}</td>
                                        <td>{enrollment.student?.email}</td>
                                        <td>{enrollment.course?.courseName}</td>
                                        <td>{enrollment.course?.courseCode}</td>
                                        <td>
                                            <button
                                                className="enrollments-delete"
                                                onClick={() => handleDelete(enrollment.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

        </div>
    );
}

export default Enrollments;
