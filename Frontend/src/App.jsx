import {Routes,Route} from 'react-router-dom'
import Home from "./pages/Home.jsx"
import List from "./pages/List.jsx"
import Navbar from "./components/navbar.jsx"

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element = {<Home/>}/>
        <Route path='/List' element = {<List/>}/>
      </Routes>
    </>
  )
}

export default App
