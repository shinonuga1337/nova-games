import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { GameDetail } from './pages/GameDetail';
import { Cart } from './pages/Cart';
import { Wishlist } from './pages/Wishlist';
import { Library } from './pages/Library';
import { GenrePage } from './pages/GenrePage';
import { SearchPage } from './pages/SearchPage'; 

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="bg-[#0b0e14] min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game/:id" element={<GameDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/library" element={<Library />} />
            <Route path="/genre/:genreName" element={<GenrePage />} />
            <Route path="/search" element={<SearchPage />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}
export default App;