// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Componente/Header/Header';
import Footer from './Componente/Footer/Footer';
import FloatingChat from './Componente/FloatingChat/FloatingChat';
import Home from './pages/Home/Home';
import NewsDetail from './pages/NewsDetail/NewsDetail';
import CategoryPage from './pages/CategoryPage/CategoryPage';
import AddNews from './pages/AddNews/AddNews';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/category/:categoria" element={<CategoryPage />} />
            <Route path="/add-news" element={<AddNews />} />
          </Routes>
        </main>
        <Footer />
        <FloatingChat />
      </div>
    </Router>
  );
}

export default App;