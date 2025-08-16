import {useState} from 'react'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import {Outlet } from 'react-router-dom'

const Website = () => {
  const [theme, setTheme] = useState("dark-app");

  const handleThemeChange = (theme) => {
    setTheme(theme);
  };
  return (
    <div className={theme}>
      <Navbar onThemeChange={handleThemeChange}/>
      <Outlet />
      <Footer></Footer>
    </div>
  )
}
export default Website
