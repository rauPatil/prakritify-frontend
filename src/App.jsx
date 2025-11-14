import { ChakraProvider } from '@chakra-ui/react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from './Home/HomePage'
import Login from './Auth/Login';
import Register from './Auth/Register';
import Profile from './Home/Profile';
import Layout from './Components/Layout';
import theme from './theme';
import ProductsPage from './Products/ProductsPage';
import WellnessPage from './Wellness/WellnessPage';
import AboutPage from './About/AboutPage';
import BlogPage from './Blog/BlogPage';
import ContactPage from './Contact/ContactPage';
import ConditionsPage from './Conditions/ConditionsPage';


function App() {
  return (
    <>
     <ChakraProvider theme={theme}>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/conditions" element={<ConditionsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/wellness" element={<WellnessPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/me" element={<Profile />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Router>
    </ChakraProvider>
    </>
  )
}

export default App
