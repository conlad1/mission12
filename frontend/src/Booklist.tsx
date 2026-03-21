import { useEffect, useState } from 'react';
import type { Book } from './types/Book';

function Booklist() {
  // State for the list of books returned from the API
  const [books, setBooks] = useState<Book[]>([]);
  // Number of books displayed per page
  const [pageSize, setPageSize] = useState<number>(5);
  // Current page number (1-indexed)
  const [pageNumber, setPageNumber] = useState<number>(1);
  // Total number of books in the database
  const [totalItems, setTotalItems] = useState<number>(0);
  // Total number of pages based on totalItems and pageSize
  const [totalPages, setTotalPages] = useState<number>(0);
  // Sort order: "default" (by ID), "title", or "author"
  const [sortBooks, setSortBooks] =
    useState<string>('default');

  // Fetch books from the API whenever pagination or sort options change
  useEffect(() => {
    const fetchProjects = async () => {
      const response = await fetch(
        `https://localhost:5000/Bookstore?pageSize=${pageSize}&pageNumber=${pageNumber}&sortBooks=${sortBooks}`
      );
      const data = await response.json();
      setBooks(data.books);
      setTotalItems(data.totalBooks);
      setTotalPages(Math.ceil(totalItems / pageSize));
    };

    fetchProjects();
  }, [
    pageSize,
    pageNumber,
    totalItems,
    totalPages,
    sortBooks,
  ]);

  return (
    <div className="container py-4 pb-5 mb-5">
      {/* Header with sort control */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Books</h1>
        <div className="d-flex align-items-center gap-2">
          <label className="form-label mb-0 text-secondary small">
            Sort by
          </label>
          <select
            className="form-select form-select-sm w-auto"
            value={sortBooks}
            onChange={(s) => {
              setSortBooks(s.target.value);
              setPageNumber(1);
            }}
          >
            <option value={'default'}>Default</option>
            <option value={'title'}>Title</option>
            <option value={'author'}>Author</option>
          </select>
        </div>
      </div>

      {/* Book cards grid - 3 columns per row */}
      <div className="row g-4">
        {books.map((b) => (
          <div className="col-4" key={b.bookId}>
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body d-flex flex-column p-4">
                <h5 className="card-title fw-semibold mb-1">
                  {b.title}
                </h5>
                <p className="text-secondary small mb-3">
                  by {b.author}
                </p>
                <div className="small text-secondary mt-auto">
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Publisher</span>
                    <span className="text-light">
                      {b.publisher}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>ISBN</span>
                    <span className="text-light">
                      {b.ISBN}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Classification</span>
                    <span className="text-light">
                      {b.classification}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Category</span>
                    <span className="text-light">
                      {b.category}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Pages</span>
                    <span className="text-light">
                      {b.pageCount}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Price</span>
                    <span className="text-light fw-semibold">
                      ${b.price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination and page size controls - fixed footer */}
      <footer className="fixed-bottom bg-dark border-top border-opacity-25 py-3">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <label className="form-label mb-0 text-secondary small">
              Show
            </label>
            <select
              className="form-select form-select-sm w-auto"
              value={pageSize}
              onChange={(p) => {
                setPageSize(Number(p.target.value));
                setPageNumber(1);
              }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
            <span className="text-secondary small">
              per page
            </span>
          </div>

          <div className="btn-group btn-group-sm">
            <button
              className="btn btn-outline-secondary"
              disabled={pageNumber === 1}
              onClick={() => setPageNumber(pageNumber - 1)}
            >
              Prev
            </button>
            {[...Array(totalPages)].map((_, index) => (
              <button
                className={`btn ${pageNumber === index + 1 ? 'btn-primary' : 'btn-outline-secondary'}`}
                key={index + 1}
                disabled={pageNumber === index + 1}
                onClick={() => setPageNumber(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            <button
              className="btn btn-outline-secondary"
              disabled={pageNumber === totalPages}
              onClick={() => setPageNumber(pageNumber + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Booklist;
