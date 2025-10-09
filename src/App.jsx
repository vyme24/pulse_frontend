import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import Discover from "./pages/Discover"
import AppLayout from "./layouts/AppLayout"
import Browser from "./pages/Browser"

function App() {

  return (
  <div className="app dk" id="app">
  <div id="content" className="app-content" role="main">
   
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/signin" element={<Login />} />
        <Route path="/auth/signup" element={<Register />} />

        <Route path="/" element={<AppLayout />}>
          <Route path="/discover" element={<Discover />} />
          <Route path="/browse" element={<Browser />} />

        </Route>
      </Routes>
    </BrowserRouter>

  </div>
  </div>
  )
}

export default App
