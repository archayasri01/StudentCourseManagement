
import { useEffect, useState } from "react";
import api from "../services/api";

function Courses() {
    const [courses, setCourses] = useState([]);
    const [form, setForm] = useState({
        courseName: "",
        courseCode: "",
        credits: 3
    });

    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");

    const loadCourses = async () => {
        try {
            const response = await api.get("/api/courses");
            setCourses(response.data);
        } catch (error) {
            setMessage("Unable to load courses.");
        }
    };

    useEffect(() => {
        loadCourses();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await api.put(`/api/courses/${editingId}`, form);
                setMessage("Course updated successfully!");
            } else {
                await api.post("/api/courses", form);
                setMessage("Course added successfully!");
            }

            setForm({
                courseName: "",
                courseCode: "",
                credits: 3
            });

            setEditingId(null);
            loadCourses();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Operation failed."
            );
        }
    };

    const handleEdit = (course) => {
        setForm({
            courseName: course.courseName,
            courseCode: course.courseCode,
            credits: course.credits
        });

        setEditingId(course.id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this course?")) {
            return;
        }

        try {
            await api.delete(`/api/courses/${id}`);
            setMessage("Course deleted successfully!");
            loadCourses();
        } catch (error) {
            setMessage("Unable to delete course.");
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setForm({
            courseName: "",
            courseCode: "",
            credits: 3
        });
        setMessage("");
    };

    return (
        <div className="courses-page">

            <header className="courses-header">
                <h1>Course Management</h1>
                <p>Organize and manage your academic courses</p>
            </header>

            <section className="courses-form-card">
                <h2>{editingId ? "Update Course" : "Add New Course"}</h2>

                <form className="courses-form" onSubmit={handleSubmit}>
                    <input
                        name="courseName"
                        placeholder="Course Name"
                        value={form.courseName}
                        onChange={handleChange}
                        minLength="3"
                        maxLength="100"
                        required
                    />

                    <input
                        name="courseCode"
                        placeholder="Course Code"
                        value={form.courseCode}
                        onChange={handleChange}
                        minLength="2"
                        maxLength="20"
                        required
                    />

                    <input
                        name="credits"
                        type="number"
                        placeholder="Credits"
                        min="0"
                        value={form.credits}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="courses-submit">
                        {editingId ? "Update Course" : "Add Course"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="courses-cancel"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    )}
                </form>

                {message && (
                    <p className="courses-message">{message}</p>
                )}
            </section>

            <section className="courses-list-card">
                <h2>Available Courses</h2>

                <div className="courses-table-wrapper">
                    <table className="courses-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Course Name</th>
                                <th>Course Code</th>
                                <th>Credits</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {courses.length === 0 ? (
                                <tr>
                                    <td colSpan="5">No courses available.</td>
                                </tr>
                            ) : (
                                courses.map((course) => (
                                    <tr key={course.id}>
                                        <td>{course.id}</td>
                                        <td>{course.courseName}</td>
                                        <td>{course.courseCode}</td>
                                        <td>{course.credits}</td>
                                        <td>
                                            <button
                                                className="courses-edit"
                                                onClick={() => handleEdit(course)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="courses-delete"
                                                onClick={() => handleDelete(course.id)}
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

export default Courses;
