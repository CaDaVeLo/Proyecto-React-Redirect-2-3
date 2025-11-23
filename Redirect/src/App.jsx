import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'
import Home from './Home'
import Suscripcion from './Suscripcion'
import Cuenta from './Cuenta'
function App() {

  return (
    <>
    <BrowserRouter>
    <Nav/>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/Suscripcion' element={<Suscripcion/>}/>
    <Route path='/Cuenta' element={<Cuenta/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
