import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import About from './component/about/About'
import Contact from './component/contact/Contact'
import Layout from './component/Layout'
import Home from './component/home/Home'
// import Button from './component/home/Button'
import Login from './component/design/Login'
import Cart from './component/cart/Cart'
import Designn from './component/design/Designn'

function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
          {/* <Route path='btn' element={<Button />} /> */}
          <Route path='design' element={<Designn />} />
          <Route path='login' element={<Login />} />~
          <Route path='cart' element={<Cart/>}/>
        </Route>
      </Routes>
    </Router>
  )
}

export default App
