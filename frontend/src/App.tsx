import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileBottomBar } from './components/layout/MobileBottomBar';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Home } from './features/home/Home';
import { About } from './features/about/About';
import { Contact } from './features/contact/Contact';
import { ProductDetail } from './features/products/ProductDetail';
import { ProductCatalog } from './features/products/ProductCatalog';
import { AdminDashboard } from './features/admin/AdminDashboard';
import { ProductEditor } from './features/admin/ProductEditor';
import { AdminLoginPage } from './features/admin/auth/AdminLoginPage';
import { ProtectedRoute } from './features/admin/auth/ProtectedRoute';
import './App.css';

const PublicLayout = () => (
  <div className="min-h-screen w-full max-w-full overflow-x-hidden min-w-0 bg-white font-sans text-gray-900 flex flex-col">
    <ScrollProgress />
    <Navbar />
    <main className="grow w-full max-w-full overflow-x-hidden min-w-0">
      <Outlet />
    </main>
    <Footer />
    <MobileBottomBar />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Login Screen */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Protected React Admin Panel Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/products/new" element={<ProductEditor />} />
          <Route path="/admin/products/:lookup/edit" element={<ProductEditor />} />
        </Route>

        {/* Public Storefront Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<ProductDetail />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/catalog" element={<ProductCatalog />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
