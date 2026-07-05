const STATUS_STYLES = {
  "to-read": "bg-gray-100 text-gray-700",
  reading: "bg-yellow-100 text-yellow-800",
  completed: "bg-green-100 text-green-800",
};

function BookItem({ book, onUpdateStatus, onDelete }) {
  return (
    <li className="bg-white rounded-lg shadow-sm p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-gray-800">{book.title}</p>
        <p className="text-sm text-gray-500">
          {book.author} · {book.genre}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_STYLES[book.status]}`}
        >
          {book.status}
        </span>

        <select
          value={book.status}
          onChange={(e) => onUpdateStatus(book._id, e.target.value)}
          className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="to-read">To Read</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
        </select>

        <button
          type="button"
          onClick={() => onDelete(book._id)}
          className="text-red-600 hover:text-red-800 text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default BookItem;
