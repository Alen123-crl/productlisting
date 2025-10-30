import Button from 'react-bootstrap/Button';
import './App.css'
import Header from './components/Header';
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import Landing from './pages/Landing';
import Allproducts from './pages/Allproducts';
import Viewproducts from './pages/Viewproducts';
import Pagenotfound from './pages/Pagenotfound';

function App() {


  return (
    <>
     <Header/>
     <Routes>
      <Route path='/'element={<Landing/>}/>
      <Route path='/products'element={<Allproducts/>}/>
      <Route path='/viewProducts/:id'element={<Viewproducts/>}/>
      <Route path='*'element={<Pagenotfound/>}/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
