import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { UserProvider } from './context/UserContext';
import Header from './components/Header';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import GenericPage from './pages/GenericPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import ProfilePage from './pages/ProfilePage';
import OrdersPage from './pages/OrdersPage';
import AddressesPage from './pages/AddressesPage';
import WalletPage from './pages/WalletPage';
import WishlistPage from './pages/WishlistPage';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F4F6FB] pb-0 font-sans flex flex-col">
      <Header />
      <div className="flex-1">
        {children}
      </div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <UserProvider>
          <CartProvider>
            <CartDrawer />
            <ProductModal />

            <Routes>
              {/* Auth Routes (No Header/Footer) */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/order-success" element={<OrderSuccessPage />} />
              <Route path="/track-order" element={<Layout><OrderTrackingPage /></Layout>} />

              {/* Main Routes (With Header/Footer) */}
              <Route path="/" element={<Layout><HomePage /></Layout>} />
              <Route path="/category/:categoryId" element={<Layout><CategoryPage /></Layout>} />

              {/* Functional Pages */}
              <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
              <Route path="/search" element={<Layout><GenericPage title="Search Results" content="Showing results for your search query." /></Layout>} />

              {/* User Account Pages */}
              <Route path="/profile" element={<Layout><ProfilePage /></Layout>} />
              <Route path="/orders" element={<Layout><OrdersPage /></Layout>} />
              <Route path="/wallet" element={<Layout><WalletPage /></Layout>} />
              <Route path="/addresses" element={<Layout><AddressesPage /></Layout>} />
              <Route path="/wishlist" element={<Layout><WishlistPage /></Layout>} />

              {/* Support & info Pages */}
              <Route path="/about" element={<Layout><GenericPage title="About Us" content="We are India's most loved quick commerce app." /></Layout>} />
              <Route path="/careers" element={<Layout><GenericPage title="Careers" content="Join our team and help us build the future of commerce." /></Layout>} />
              <Route path="/press" element={<Layout><GenericPage title="Press" content="Latest news and updates from Blinkit." /></Layout>} />
              <Route path="/team" element={<Layout><GenericPage title="Our Team" content="Meet the people building Blinkit." /></Layout>} />
              <Route path="/partner" element={<Layout><GenericPage title="Become a Partner" content="Grow your business with us." /></Layout>} />

              {/* Legal Pages */}
              <Route path="/privacy" element={<Layout><GenericPage title="Privacy Policy" content="Your privacy is important to us. Read how we handle your data." /></Layout>} />
              <Route path="/terms" element={<Layout><GenericPage title="Terms of Service" content="Please read these terms carefully before using our services." /></Layout>} />
              <Route path="/refund" element={<Layout><GenericPage title="Refund Policy" content="Information about refunds and returns." /></Layout>} />
              <Route path="/delivery-policy" element={<Layout><GenericPage title="Delivery Policy" content="Details about our delivery areas and timelines." /></Layout>} />
              <Route path="/security" element={<Layout><GenericPage title="Security" content="We take security seriously. Read about our practices." /></Layout>} />

              {/* App Pages */}
              <Route path="/download" element={<Layout><GenericPage title="Download App" content="Get the Blinkit app for the best experience." /></Layout>} />
              <Route path="/investor-relations" element={<Layout><GenericPage title="Investor Relations" content="Financial reports and investor information." /></Layout>} />
              <Route path="/blog" element={<Layout><GenericPage title="Blog" content="Read our latest stories and updates." /></Layout>} />
            </Routes>
          </CartProvider>
        </UserProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
