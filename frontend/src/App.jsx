import { useEffect, useState } from "react";
import { fetchBooks, addBook, updateBookStatus, deleteBook } from "./api/books";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    try {
      setLoading(true);
      const data = await fetchBooks();
      setBooks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(bookData) {
    try {
      const newBook = await addBook(bookData);
      setBooks((prev) => [newBook, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdateStatus(id, status) {
    try {
      const updated = await updateBookStatus(id, status);
      setBooks((prev) => prev.map((b) => (b._id === id ? updated : b)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        <h1 className="text-3xl font-semibold text-gray-800 text-center">
          Book Club
        </h1>

        {error && (
          <p className="bg-red-100 text-red-700 text-sm rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <BookForm onAdd={handleAdd} />

        {loading ? (
          <p className="text-gray-500 text-center py-8">Loading books...</p>
        ) : (
          <BookList
            books={books}
            onUpdateStatus={handleUpdateStatus}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default App;
