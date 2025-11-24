import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
import User from './User'
import Data from  './Data'
import Ad from './Ad'
import All from './All'
import Pro from './Pro'
import Profile  from './Profile'
import "bootstrap/dist/css/bootstrap.min.css";

 
function App() {
  

  return (
    <>
      <BrowserRouter>
        <Navbar/>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/user' element={<User/>}/>
            <Route path='/data' element={<Data/>}/>
            <Route path='/ad' element={<Ad/>}/>
            <Route path='/all' element={<All/>}/>
            <Route path='/pro' element={<Pro/>}/>
            <Route path='/profile' element={<Profile/>}/>
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
