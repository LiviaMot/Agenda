import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
// import Footer from './components/Footer'
// import Home from './pages/Home'
import Customers from './pages/Customers'
import Login from './pages/Login'
import CreateCustomer from './pages/Customers/create'
import UpdateCustomer from './pages/Customers/update'
import { AuthProvider } from './auth/Context'

function App() {

  return (
    <>
      <AuthProvider>
        <Header />
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/login' element={<Login />} />

          <Route element={<PrivateRoute />}>
            <Route path='/customers' element={<Customers />} />
            <Route path='/create/customer' element={<CreateCustomer />} />
            <Route path='/update/customer' element={<UpdateCustomer />} />
          </Route>
        </Routes>
        {/* <Footer /> */}
      </AuthProvider>
    </>
  )
}

export default App
