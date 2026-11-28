import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import AddBook from "../components/AddBook";
import EditBook from "../components/EditBook";

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const [deletingBook, setDeletingBook] = useState(null);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await API.get("/books");
                setBooks(response.data.books || []);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Failed to load books."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleDelete = async (bookId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this book?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/books/${bookId}`);

            setBooks((prevBooks) =>
                prevBooks.filter((book) => book._id !== bookId)
            );

            setDeletingBook(null);
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to delete book."
            );
        }
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div>
                    <h1>Book Management System</h1>
                    <p>Welcome, {user?.name || "User"}!</p>
                    <span className="role-badge">
                        {user?.role || "User"}
                    </span>
                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </header>

            <main className="dashboard-content">
                <h2>My Books</h2>
                <p className="dashboard-subtitle">
                    Manage and explore your book collection.
                </p>

                <button
                    className="add-book-button"
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    + Add New Book
                </button>

                {showAddForm && (
                    <AddBook
                        onBookAdded={async () => {
                            const response = await API.get("/books");
                            setBooks(response.data.books || []);
                        }}
                        onCancel={() => setShowAddForm(false)}
                    />
                )}

                {editingBook && (
                    <EditBook
                        book={editingBook}
                        onBookUpdated={async () => {
                            const response = await API.get("/books");
                            setBooks(response.data.books || []);
                        }}
                        onCancel={() => setEditingBook(null)}
                    />
                )}

                {loading && <p>Loading books...</p>}

                {error && <p className="error-message">{error}</p>}

                {!loading && !error && (
                    <>
                        <p className="book-count">
                            Total Books: {books.length}
                        </p>

                        {books.length === 0 ? (
                            <p>No books found. Your collection is empty.</p>
                        ) : (
                            <div className="book-grid">
                                {books.map((book) => (
                                    <div className="book-card" key={book._id}>
                                        <h3>{book.title}</h3>
                                        <p>Author: {book.author}</p>
                                        <p>Category: {book.category}</p>
                                        <p>
                                            Published Year: {book.publishedYear || "N/A"}
                                        </p>
                                        <p>
                                            {book.description || "No description available."}
                                        </p>
                                        <button
                                            className="edit-button"
                                            onClick={() => setEditingBook(book)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(book._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}

export default Dashboard;