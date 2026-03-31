import { useEffect, useState } from 'react';
import type { Book } from './types/Book';
import { useCart } from './CartContext';

function Booklist({
  onViewCart,
  initialPage,
}: {
  onViewCart: (currentPage: number) => void;
  initialPage?: number;
}) {
  // State for the list of books returned from the API
  const [books, setBooks] = useState<Book[]>([]);
  // Number of books displayed per page
  const [pageSize, setPageSize] = useState<number>(5);
  // Current page number (1-indexed)
  const [pageNumber, setPageNumber] = useState<number>(initialPage ?? 1);
  // Total number of books in the database
  const [totalItems, setTotalItems] = useState<number>(0);
  // Total number of pages based on totalItems and pageSize
  const [totalPages, setTotalPages] = useState<number>(0);
  // Sort order: "default" (by ID), "title", or "author"
  const [sortBooks, setSortBooks] = useState<string>('default');
  // Category filter
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  // Available categories from the API
  const [categories, setCategories] = useState<string[]>([]);
  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string>('');
  const [showToast, setShowToast] = useState<boolean>(false);

  const { addToCart, totalItems: cartItemCount, totalPrice } = useCart();

  // Fetch categories once on mount
  useEffect(() => {
    const fetchCategories = async () => {
      const response = await fetch(
        'https://localhost:5000/Bookstore/categories'
      );
      const data = await response.json();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  // Fetch books from the API whenever pagination, sort, or category changes
  useEffect(() => {
    const fetchBooks = async () => {
      const categoryParam = selectedCategory
        ? `&category=${encodeURIComponent(selectedCategory)}`
        : '';
      const response = await fetch(
        `https://localhost:5000/Bookstore?pageSize=${pageSize}&pageNumber=${pageNumber}&sortBooks=${sortBooks}${categoryParam}`
      );
      const data = await response.json();
      setBooks(data.books);
      setTotalItems(data.totalBooks);
      setTotalPages(Math.ceil(data.totalBooks / pageSize));
    };

    fetchBooks();
  }, [pageSize, pageNumber, sortBooks, selectedCategory]);

  const handleAddToCart = (book: Book) => {
    addToCart(book);
    setToastMessage(`"${book.title}" added to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="container py-4 pb-5 mb-5">
      {/* Bootstrap Toast notification (NEW BOOTSTRAP FEATURE #1) */}
      <div
        className="toast-container position-fixed top-0 end-0 p-3"
        style={{ zIndex: 1080 }}
      >
        <div
          className={`toast align-items-center text-bg-success border-0 ${showToast ? 'show' : 'hide'}`}
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body">{toastMessage}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setShowToast(false)}
            ></button>
          </div>
        </div>
      </div>

      {/* Header row with title, cart summary, and sort control */}
      <div className="row align-items-center mb-4">
        <div className="col">
          <h1 className="mb-0">Books</h1>
        </div>
        <div className="col-auto">
          {/* Cart summary with Bootstrap Badge (NEW BOOTSTRAP FEATURE #2) */}
          <button
            className="btn btn-outline-primary position-relative me-3"
            onClick={() => onViewCart(pageNumber)}
          >
            Cart
            {cartItemCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
        <div className="col-auto">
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
      </div>

      {/* Cart summary bar */}
      {cartItemCount > 0 && (
        <div
          className="alert alert-info d-flex justify-content-between align-items-center mb-4"
          role="alert"
        >
          <span>
            <strong>{cartItemCount}</strong> item{cartItemCount !== 1 && 's'} in
            cart &mdash; <strong>${totalPrice.toFixed(2)}</strong>
          </span>
          <button className="btn btn-sm btn-info" onClick={() => onViewCart(pageNumber)}>
            View Cart
          </button>
        </div>
      )}

      {/* Category filter buttons */}
      <div className="mb-4">
        <label className="form-label text-secondary small mb-2 d-block">
          Filter by Category
        </label>
        <div className="d-flex flex-wrap gap-2">
          <button
            className={`btn btn-sm ${selectedCategory === '' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => {
              setSelectedCategory('');
              setPageNumber(1);
            }}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => {
                setSelectedCategory(cat);
                setPageNumber(1);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Showing results info */}
      <p className="text-secondary small mb-3">
        Showing {books.length} of {totalItems} book
        {totalItems !== 1 && 's'}
        {selectedCategory && (
          <>
            {' '}
            in <strong>{selectedCategory}</strong>
          </>
        )}
      </p>

      {/* Book cards grid - responsive Bootstrap grid */}
      <div className="row g-4">
        {books.map((b) => (
          <div className="col-12 col-md-6 col-lg-4" key={b.bookId}>
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body d-flex flex-column p-4">
                <h5 className="card-title fw-semibold mb-1">{b.title}</h5>
                <p className="text-secondary small mb-3">by {b.author}</p>
                <div className="small text-secondary mt-auto">
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Publisher</span>
                    <span className="text-light">{b.publisher}</span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>ISBN</span>
                    <span className="text-light">{b.ISBN}</span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Classification</span>
                    <span className="text-light">{b.classification}</span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Category</span>
                    <span className="text-light">{b.category}</span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Pages</span>
                    <span className="text-light">{b.pageCount}</span>
                  </div>
                  <div className="d-flex justify-content-between border-top border-opacity-25 pt-2 mt-2">
                    <span>Price</span>
                    <span className="text-light fw-semibold">
                      ${b.price.toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  className="btn btn-primary btn-sm mt-3 w-100"
                  onClick={() => handleAddToCart(b)}
                >
                  Add to Cart
                </button>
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
            <span className="text-secondary small">per page</span>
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
