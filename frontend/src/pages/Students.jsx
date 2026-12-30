
import { useEffect, useState } from "react";
import api from "../services/api";

function Students() {
    const [students, setStudents] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        year: 1
    });

    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");

    const loadStudents = async () => {
        try {
            const response = await api.get("/api/students");
            setStudents(response.data);
        } catch (error) {
            setMessage("Unable to load students.");
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setForm({
            name: "",
            email: "",
            department: "",
            year: 1
        });
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await api.put(`/api/students/${editingId}`, form);
                setMessage("Student updated successfully!");
            } else {
                await api.post("/api/students", form);
                setMessage("Student added successfully!");
            }

            resetForm();
            loadStudents();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Operation failed."
            );
        }
    };

    const handleEdit = (student) => {
        setForm({
            name: student.name,
            email: student.email,
            department: student.department,
            year: student.year
        });

        setEditingId(student.id);
        setMessage("");
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            await api.delete(`/api/students/${id}`);
            setMessage("Student deleted successfully!");
            loadStudents();
        } catch (error) {
            setMessage("Unable to delete student.");
        }
    };

    return (
        <div className="students-page">

            <header className="students-header">
                <h1>Student Management</h1>
                <p>Manage student records and academic information</p>
            </header>

            <section className="students-form-card">

                <h2>
                    {editingId ? "Update Student" : "Add New Student"}
                </h2>

                <form onSubmit={handleSubmit} className="students-form">

                    <input
                        name="name"
                        placeholder="Student Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="department"
                        placeholder="Department"
                        value={form.department}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="year"
                        type="number"
                        min="1"
                        placeholder="Year"
                        value={form.year}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="students-submit">
                        {editingId ? "Update Student" : "Add Student"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="students-cancel"
                            onClick={resetForm}
                        >
                            Cancel
                        </button>
                    )}

                </form>

            </section>

            {message && (
                <p className="students-message">{message}</p>
            )}

            <section className="students-list-card">

                <h2>Student List</h2>

                <table className="students-table">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Year</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.length > 0 ? (
                            students.map((student) => (
                                <tr key={student.id}>
                                    <td>{student.id}</td>
                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.department}</td>
                                    <td>{student.year}</td>

                                    <td>
                                        <button
                                            className="students-edit"
                                            onClick={() => handleEdit(student)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="students-delete"
                                            onClick={() => handleDelete(student.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6">
                                    No students found.
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </section>

        </div>
    );
}

export default Students;
