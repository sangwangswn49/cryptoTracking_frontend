import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from '../auth/Login'
import Website from '../website/Website' 
import Registration from '../auth/Registration'
import Home from '../pages/Home/Home'
import Coin from '../pages/Coin/Coin'
import Info from '../pages/Info/Info'
import Following from '../pages/Following/Following'
import TradeBoard from '../components/TradeBoard/TradeBoard'
import CoinContextProvider from '../contexts/CoinContext'
import { AuthProvider } from '../contexts/AuthContext'
import OrderContextProvider from '../contexts/OrderContext'

const AppRoutes = () => {
  return (
    <div>
      <AuthProvider>
      <OrderContextProvider>
      <CoinContextProvider>
      <Routes>
        <Route path='/' element={<Login/> }></Route>
        <Route path='/sign-up' element={<Registration/>}></Route>
        <Route path='/*' element={<Website/>}>
            <Route path='home' element={<Home />}></Route>
            <Route path='info' element={<Info />}></Route>
            <Route path='following' element={<Following />}></Route>
            <Route path='coin/:coinID' element={<Coin />}></Route>
            <Route path='trade/:coinID' element={<TradeBoard />}></Route>
        </Route>
      </Routes>
      </CoinContextProvider>
      </OrderContextProvider>
      </AuthProvider>
    </div>
  )
}
export default AppRoutes