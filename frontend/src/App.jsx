
import './App.css'

import { Routes, Route } from "react-router";


import About from './pages/About';

import Blogpage from './pages/Blogpage';
import DealersPage from './pages/DealersPage';
import Contactpage from "./pages/Cantactpage";

import Login from './AuthPages/Login';
import RegisterPage from './AuthPages/RegisterPage';


import { WrapperProvider } from './StateManagement/ContextAPI';
import UserProfile from './AuthPages/UserProfile';
import Home from './pages/HomePage/Home';
import ProductPage from './pages/ProductPage/ProductPage';
import ProductDetails from './pages/ProductPage/ProductComponent/ProductDetails';

import PaymentMethods from './Components/PaymentMethods/PaymentMethods';
import Dashboard from './AdminDashboard&Pages&Components/AdminPages/Dashboard';
import AdminProducts from './AdminDashboard&Pages&Components/AdminPages/AdminProducts';
import Admin from './AdminDashboard&Pages&Components/AdminPages/Admin';
import MainLayout from './MainLayout/MainLayout';
import AddAdminProduct from './AdminDashboard&Pages&Components/AdminPages/AddAdminProduct';
import OrdersPage from './AdminDashboard&Pages&Components/AdminPages/OrdersPage';
import OrderDetails from './AdminDashboard&Pages&Components/AdminComponents/OrdersComponents/OrderDetails';
import CustomersPage from './AdminDashboard&Pages&Components/AdminPages/CustomersPage';
import AdminDealers from './AdminDashboard&Pages&Components/AdminPages/AdminDealers';
import ShippingPage from './AdminDashboard&Pages&Components/AdminPages/ShippingPage';
import CheckOutPage from './pages/CheckOutPage/CheckOutPage';
import Navbar from './Components/commonComponent/Navbar';
import AdminProfilePage from './AdminDashboard&Pages&Components/AdminPages/AdminProfilePage';
import Footer from './Components/commonComponent/Footer';




function App() {


  return (
    <>

      <WrapperProvider >
        <Routes>
          <Route element={<Navbar/>}>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path="/product-page" element={<ProductPage />} />
            <Route path='/:category/product-details/:id' element={<ProductDetails />} />
            <Route path='/checkout-page' element={<CheckOutPage/>} />
            <Route path='/blog-page' element={<Blogpage />} />
            <Route path="/dealers-page" element={<DealersPage />} />
            <Route path="/contact-page" element={<Contactpage />} />
            <Route path='/user-profile/:id' element={<UserProfile />} />
            <Route path='/login-page' element={<Login />} />
            <Route path='/register-page' element={<RegisterPage />} />
            <Route path='/select-payment-methods' element={<PaymentMethods />} />
          </Route>


          <Route path='/admin' element={<Admin />}>
            <Route path='dashboard' element={<Dashboard />} />
            <Route path='products' element={<AdminProducts />} />
            <Route path='addproduct' element={<AddAdminProduct/>} />
            <Route path='admin-order-page' element={<OrdersPage/>}/>
            <Route path='admin-order-details/:orderId' element={<OrderDetails/>}/>
            <Route path='admin-customer-page' element={<CustomersPage/>}/>
            <Route path='admin-dealer-page' element={<AdminDealers/>}/>
            <Route path='admin-shippment-page' element={<ShippingPage/>}/>
            <Route path='admin-profile-page' element={<AdminProfilePage/>}/>


          </Route>


        </Routes>
         <Footer/>
      </WrapperProvider>
    </>
  )
}

export default App
