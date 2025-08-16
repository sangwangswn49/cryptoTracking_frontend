import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { CoinContext } from '../../contexts/CoinContext';
import { Link } from 'react-router-dom';


const Orders = () => {

  const {allCoin, currency} = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState('');
  const [rank1, setRank1] = useState(0);
  const [rank2, setRank2] = useState(25);

  const inputHandler = (event)=>{
    setInput(event.target.value);
    if (event.target.value === "")
      setDisplayCoin(allCoin);
  }

  const searchHandler = async(event) =>{
    event.preventDefault();
    const coins = await allCoin.filter((item)=>{
      return item.name.toLowerCase().includes(input.toLowerCase());
    })
    setDisplayCoin(coins);
  }

  useEffect(()=>{
    setDisplayCoin(allCoin);
  }, [allCoin])

  const rankHandler = (event)=>{
    switch (event.target.value){
      case "1,25":{
        setRank1(0);
        setRank2(25);
        break;
      }
      case "26,50":{
        setRank1(25);
        setRank2(50);
        break;
      }
      case "51,75":{
        setRank1(50);
        setRank2(75);
        break;
      }
      case "76,100":{
        setRank1(75);
        setRank2(100);
        break;
      }
      default:{
        setRank1(0);
        setRank2(25);
        break;
      }
    }
  }

  return (
    <div className="home">
      <div className="hero">
        <h3>Crypto Marketplace</h3>
        <form onSubmit={searchHandler}>
          <input onChange={inputHandler} value={input} list='coin-list' type='text' placeholder='Search crypto...' required></input>

          <datalist id='coin-list'>
            {allCoin.map((item, index)=>(
              <option key={index} value={item.name}></option>
            ))}
          </datalist>

          <button type='submit'>Search</button>
        </form>
        <select title='rank' onChange={rankHandler}>
                <option value="0,50">1-25</option>
                <option value="26,50">26-50</option>  
                <option value="51,75">51-75</option> 
                <option value="76,100">76-100</option>     
        </select>
      </div>
      <div className="crypto-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{textAlign:"center"}}>24H Change</p>
          <p style={{textAlign:"right"}}>Market Cap</p>
        </div>
        {
          displayCoin.slice(rank1,rank2).map((item, index)=>(
            <Link to={`/coin/${item.id}`} className="table-layout" key={index}>
              <p>{item.market_cap_rank}</p>

              <div>
                <img src={item.image} alt="" />
                <p>{item.name + " - " +  item.symbol.toUpperCase()}</p>
              </div>

              <p>{currency.symbol} {item.current_price.toLocaleString()}</p>

              <p className={item.price_change_percentage_24h > 0 ? "green" : "red"} style={{textAlign:"center"}}> 
                {Math.floor(item.price_change_percentage_24h*1000)/1000} 
              </p>

              <p style={{textAlign:"right"}}> {currency.symbol} {item.market_cap.toLocaleString()} </p>
            </Link>
          ))
        }
      </div>
    </div>
  )
}

export default Orders
