import { useState } from 'react';
import './App.css';
import Booklist from './Booklist';
import CartPage from './CartPage';
import { CartProvider } from './CartContext';

function App() {
  const [currentPage, setCurrentPage] = useState<'books' | 'cart'>('books');
  // Remember which book list page the user was on when they navigate to cart
  const [savedBookPage, setSavedBookPage] = useState<number>(1);

  const handleViewCart = (bookPageNumber: number) => {
    setSavedBookPage(bookPageNumber);
    setCurrentPage('cart');
  };

  return (
    <CartProvider>
      {currentPage === 'books' ? (
        <Booklist
          onViewCart={handleViewCart}
          initialPage={savedBookPage}
        />
      ) : (
        <CartPage onContinueShopping={() => setCurrentPage('books')} />
      )}
    </CartProvider>
  );
}

export default App;
