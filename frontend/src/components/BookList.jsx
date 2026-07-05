import BookItem from "./BookItem";

function BookList({ books, onUpdateStatus, onDelete }) {
  if (books.length === 0) {
    return <p className="text-gray-500 text-center py-8">No books yet — add your first one above.</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default BookList;
