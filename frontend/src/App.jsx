import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LangProvider } from './context/LangContext';
import ProtectedRoute from './routes/ProtectedRoute';

import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SpareParts from './pages/SpareParts';
import StockIn from './pages/StockIn';
import StockOut from './pages/StockOut';
import Profile from './pages/Profile';

import './index.css';

const Layout = ({ children }) => (
  <div className="layout">
    <Sidebar />
    <div className="main-content">
      <div className="content">{children}</div>
      <Footer />
    </div>
  </div>
);

function App() {
  return (
    <LangProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login"    element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/"           element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
            <Route path="/spareparts" element={<ProtectedRoute><Layout><SpareParts /></Layout></ProtectedRoute>} />
            <Route path="/stockin"    element={<ProtectedRoute><Layout><StockIn /></Layout></ProtectedRoute>} />
            <Route path="/stockout"   element={<ProtectedRoute><Layout><StockOut /></Layout></ProtectedRoute>} />
            <Route path="/profile"    element={<ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>} />
          </Routes>
        </Router>
      </AuthProvider>
    </LangProvider>
  );
}

export default App;
