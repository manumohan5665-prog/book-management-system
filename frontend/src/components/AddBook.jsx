import { useState } from "react";
import API from "../services/api";

function AddBook({ onBookAdded, onCancel }) {
    const [formData, setFormData] = useState({
        title: "",
        author: "",
        category: "",
        publishedYear: "",
        description: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const bookData = {
                ...formData,
            };

            if (formData.publishedYear.trim()) {
                bookData.publishedYear = Number(formData.publishedYear);
            } else {
                delete bookData.publishedYear;
            }

            await API.post("/books", bookData);

            await onBookAdded();

            setMessage("Book added successfully!");

            setFormData({
                title: "",
                author: "",
                category: "",
                publishedYear: "",
                description: "",
            });

            onCancel();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Failed to add book."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-book-card">
            <h2>Add New Book</h2>

            {message && <p className="form-message">{message}</p>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Book Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter book title"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Author</label>
                    <input
                        type="text"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        placeholder="Enter author name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <input
                        type="text"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        placeholder="e.g. Fiction, Finance, Self Help"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Published Year</label>
                    <input
                        type="number"
                        name="publishedYear"
                        value={formData.publishedYear}
                        onChange={handleChange}
                        placeholder="e.g. 2024"
                        min="1"
                        max={new Date().getFullYear()}
                    />
                </div>

                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter book description"
                        rows="4"
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading}
                    >
                        {loading ? "Adding Book..." : "Add Book"}
                    </button>

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddBook;