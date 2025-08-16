import React, { useContext, useState } from 'react'
import './Navbar.css'
import { CoinContext } from '../../contexts/CoinContext'
import { Link } from 'react-router-dom'


const Navbar = ({onThemeChange}) => {

  const {setCurrency} = useContext(CoinContext);

  const currencyHandler = (event)=>{
    switch (event.target.value){
      case "usd":{
        setCurrency({name:"usd", symbol:"$"});
        break;
      }
      case "eur":{
        setCurrency({name:"eur", symbol:"€"});
        break;
      }
      case "vnd":{
        setCurrency({name:"vnd", symbol:"₫"});
        break;
      }
      default:{
        setCurrency({name:"usd", symbol:"$"});
        break;
      }
    }
  }

  const themeHandler = (event)=>{
    switch (event.target.value){
      case "light":{
        onThemeChange("light-app");
        break;
      }
      case "dark":{
        onThemeChange("dark-app");
        break;
      }
      default:{
        onThemeChange("dark-app");
        break;
      }
    }
  }

  return (
    <div className='navbar'>
      <Link to={'/home'}>
        <div className="img">
          <img src="src/assets/vite.svg" alt=""/>
        </div>       
      </Link>
        <ul>
            <Link to={'/home'}><li>Markets</li></Link>
            <Link to={'/following'}><li>Following</li></Link>
            <Link to={'/info'}><li>Info</li></Link>

        </ul>
        <div className="nav-right">
            <select title='currency' onChange={currencyHandler}>
                <option value="usd">USD</option>
                <option value="eur">EURO</option>      
                <option value="vnd">VND</option>         
            </select>
            <select title='theme' onChange={themeHandler}>
                <option value="dark">Dark</option>
                <option value="light">Light</option>             
            </select>
            <button>
                <Link to='/'>Sign out</Link>
            </button>
            <div className="user">
              <h5>Welcome {localStorage.getItem('userName')}</h5>
              
            </div>
            
        </div>
    </div>
  )
}

export default Navbar



