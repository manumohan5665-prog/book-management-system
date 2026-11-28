import { useState } from "react";
import API from "../services/api";

function EditBook({ book, onBookUpdated, onCancel }) {
    const [formData, setFormData] = useState({
        title: book.title || "",
        author: book.author || "",
        category: book.category || "",
        publishedYear: book.publishedYear || "",
        description: book.description || "",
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

            if (String(formData.publishedYear).trim()) {
                bookData.publishedYear = Number(formData.publishedYear);
            } else {
                delete bookData.publishedYear;
            }

            await API.put(`/books/${book._id}`, bookData);

            await onBookUpdated();
            onCancel();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Failed to update book."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-book-card">
            <h2>Edit Book</h2>

            {message && <p className="error-message">{message}</p>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Book Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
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
                        rows="4"
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading}
                    >
                        {loading ? "Updating..." : "Update Book"}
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

export default EditBook;