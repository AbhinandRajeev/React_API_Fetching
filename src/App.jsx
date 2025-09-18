
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import LandingPage from './Pages/LandingPage'
import Products from './Pages/Products'
import ViewProducts from './Pages/ViewProducts'
import Pnf from './Pages/Pnf'

function App() {
 

  return (
    <>
      <Header/>
      <Routes>
        <Route path = '' element = {<LandingPage/>}/>
        <Route path = 'products' element = {<Products/>}/>
        <Route path = '/ViewProducts/:id' element = {<ViewProducts/>}/>
        <Route path = '*' element = {<Pnf/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
