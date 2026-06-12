import { useCallback, useEffect, useState } from "react";
import "./Students.css";

const fetchStudents = async () => {
    // Simulate an API call with pagination and filtering
    return new Promise((resolve) => {
        setTimeout(() => {
            const allStudents = [
                {
                    studentId: 1,
                    name: "Alice Johnson",
                    status: "active",
                    activeTab: "home",
                    email: "alice@example.com",
                    grade: "A",
                    rev: 1,
                },
                {
                    studentId: 2,
                    name: "Bob Smith",
                    status: "inactive",
                    activeTab: "profile",
                    email: "bob@example.com",
                    grade: "B",
                    rev: 1,
                },
                {
                    studentId: 3,
                    name: "Charlie Brown",
                    status: "active",
                    activeTab: "settings",
                    email: "charlie@example.com",
                    grade: "A",
                    rev: 1,
                },
                {
                    studentId: 4,
                    name: "Diana Prince",
                    status: "active",
                    activeTab: "home",
                    email: "diana@example.com",
                    grade: "A+",
                    rev: 1,
                },
                {
                    studentId: 5,
                    name: "Eve Williams",
                    status: "inactive",
                    activeTab: "profile",
                    email: "eve@example.com",
                    grade: "C",
                    rev: 1,
                },
            ];
            resolve(allStudents);
        }, 500);
    });
};

const Students = () => {
    const [allStudents, setAllStudents] = useState([]);
    const [students, setStudents] = useState([]);
    const [paginationModel, setPaginationModel] = useState({
        page: 1,
        pageSize: 25,
    });
    const [filterModel, setFilterModel] = useState({
        name: "",
        status: "",
    });
    const [loading, setLoading] = useState(false);
    const [newStudent, setNewStudent] = useState({
        name: "",
        email: "",
        status: "active",
        grade: "",
    });

    // Load initial students
    useEffect(() => {
        const loadStudents = async () => {
            setLoading(true);
            const data = await fetchStudents();
            setAllStudents(data);
            setLoading(false);
        };

        loadStudents();
    }, []);

    // Filter and paginate students
    const filterStudents = useCallback(() => {
        let filtered = allStudents;

        // Apply filters
        if (filterModel.name) {
            filtered = filtered.filter((stud) =>
                stud.name
                    .toLowerCase()
                    .includes(filterModel.name.toLowerCase()),
            );
        }

        if (filterModel.status) {
            filtered = filtered.filter(
                (stud) =>
                    stud.status.toLowerCase() ===
                    filterModel.status.toLowerCase(),
            );
        }

        // Apply pagination
        const startIndex =
            (paginationModel.page - 1) * paginationModel.pageSize;
        const endIndex = startIndex + paginationModel.pageSize;
        const paginated = filtered.slice(startIndex, endIndex);

        setStudents(paginated);
    }, [allStudents, filterModel, paginationModel]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setPaginationModel((prev) => ({
            ...prev,
            page: 1,
        }));
    }, [filterModel]);

    // Re-filter when dependencies change
    useEffect(() => {
        filterStudents();
    }, [filterStudents]);

    // WebSocket simulation for real-time updates
    useEffect(() => {
        // Simulate WebSocket connection
        const simulateWebSocketUpdate = () => {
            const deltaStudent = {
                studentId: 1,
                rev: 3,
                patch: {
                    activeTab: "profile",
                },
            };

            setAllStudents((prev) => {
                const studentIndex = prev.findIndex(
                    (stud) => stud.studentId === deltaStudent.studentId,
                );

                if (studentIndex === -1) return prev;

                const updatedStudents = [...prev];
                updatedStudents[studentIndex] = {
                    ...updatedStudents[studentIndex],
                    ...deltaStudent.patch,
                    rev: deltaStudent.rev,
                };

                return updatedStudents;
            });
        };

        // Uncomment to enable WebSocket simulation
        // const timer = setTimeout(simulateWebSocketUpdate, 3000);
        // return () => clearTimeout(timer);
    }, []);

    const handleAddStudent = (e) => {
        e.preventDefault();

        if (!newStudent.name || !newStudent.email) {
            alert("Please fill in all required fields");
            return;
        }

        const student = {
            studentId: allStudents.length + 1,
            name: newStudent.name,
            email: newStudent.email,
            status: newStudent.status,
            grade: newStudent.grade,
            activeTab: "home",
            rev: 1,
        };

        setAllStudents((prev) => [...prev, student]);
        setNewStudent({
            name: "",
            email: "",
            status: "active",
            grade: "",
        });
    };

    const handleDeleteStudent = (studentId) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            setAllStudents((prev) =>
                prev.filter((stud) => stud.studentId !== studentId),
            );
        }
    };

    const handleToggleStatus = (studentId) => {
        setAllStudents((prev) =>
            prev.map((stud) =>
                stud.studentId === studentId
                    ? {
                          ...stud,
                          status:
                              stud.status === "active" ? "inactive" : "active",
                      }
                    : stud,
            ),
        );
    };

    const totalPages = Math.ceil(
        allStudents.filter((stud) => {
            let matches = true;
            if (filterModel.name) {
                matches =
                    matches &&
                    stud.name
                        .toLowerCase()
                        .includes(filterModel.name.toLowerCase());
            }
            if (filterModel.status) {
                matches =
                    matches &&
                    stud.status.toLowerCase() ===
                        filterModel.status.toLowerCase();
            }
            return matches;
        }).length / paginationModel.pageSize,
    );

    return (
        <div className="student-management">
            <h1>Student Management System</h1>

            {/* Add New Student Form */}
            <div className="add-student-form">
                <h2>Add New Student</h2>
                <form onSubmit={handleAddStudent}>
                    <input
                        type="text"
                        placeholder="Name *"
                        value={newStudent.name}
                        onChange={(e) =>
                            setNewStudent({
                                ...newStudent,
                                name: e.target.value,
                            })
                        }
                    />
                    <input
                        type="email"
                        placeholder="Email *"
                        value={newStudent.email}
                        onChange={(e) =>
                            setNewStudent({
                                ...newStudent,
                                email: e.target.value,
                            })
                        }
                    />
                    <select
                        value={newStudent.status}
                        onChange={(e) =>
                            setNewStudent({
                                ...newStudent,
                                status: e.target.value,
                            })
                        }
                    >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Grade"
                        value={newStudent.grade}
                        onChange={(e) =>
                            setNewStudent({
                                ...newStudent,
                                grade: e.target.value,
                            })
                        }
                    />
                    <button type="submit">Add Student</button>
                </form>
            </div>

            {/* Students Table */}
            <div className="students-table">
                <h2>Students List</h2>
                {loading ? (
                    <p>Loading students...</p>
                ) : (
                    <>
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th>Grade</th>
                                    <th>Active Tab</th>
                                    <th>Actions</th>
                                </tr>
                                <tr className="filter-row">
                                    <th></th>
                                    <th>
                                        <input
                                            type="text"
                                            placeholder="Filter by name..."
                                            value={filterModel.name}
                                            onChange={(e) =>
                                                setFilterModel({
                                                    ...filterModel,
                                                    name: e.target.value,
                                                })
                                            }
                                        />
                                    </th>
                                    <th></th>
                                    <th>
                                        <select
                                            value={filterModel.status}
                                            onChange={(e) =>
                                                setFilterModel({
                                                    ...filterModel,
                                                    status: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="">All</option>
                                            <option value="active">
                                                Active
                                            </option>
                                            <option value="inactive">
                                                Inactive
                                            </option>
                                        </select>
                                    </th>
                                    <th></th>
                                    <th></th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="7"
                                            style={{ textAlign: "center" }}
                                        >
                                            No students found
                                        </td>
                                    </tr>
                                ) : (
                                    students.map((student) => (
                                        <tr key={student.studentId}>
                                            <td>{student.studentId}</td>
                                            <td>{student.name}</td>
                                            <td>{student.email}</td>
                                            <td>
                                                <span
                                                    className={`status-badge ${student.status}`}
                                                >
                                                    {student.status}
                                                </span>
                                            </td>
                                            <td>{student.grade}</td>
                                            <td>{student.activeTab}</td>
                                            <td className="actions">
                                                <button
                                                    onClick={() =>
                                                        handleToggleStatus(
                                                            student.studentId,
                                                        )
                                                    }
                                                    className="btn-toggle"
                                                >
                                                    Toggle Status
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleDeleteStudent(
                                                            student.studentId,
                                                        )
                                                    }
                                                    className="btn-delete"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>

                        {/* Pagination Controls */}
                        <div className="pagination">
                            <button
                                disabled={paginationModel.page === 1}
                                onClick={() =>
                                    setPaginationModel((prev) => ({
                                        ...prev,
                                        page: prev.page - 1,
                                    }))
                                }
                            >
                                Previous
                            </button>
                            <span>
                                Page {paginationModel.page} of {totalPages || 1}
                            </span>
                            <button
                                disabled={paginationModel.page >= totalPages}
                                onClick={() =>
                                    setPaginationModel((prev) => ({
                                        ...prev,
                                        page: prev.page + 1,
                                    }))
                                }
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Students;
