import { useContext, useEffect, useState } from 'react';
import './Following.css';
import { CoinContext } from '../../contexts/CoinContext';
import { Link } from 'react-router-dom';
import UserAPI from '../../api/UserAPI';

const Following = () => {
  const { fetchUserByUserName } = UserAPI();
  const  userName  = localStorage.getItem("userName");
  const [coinList, setcoinList] = useState([]);
  const { allCoin, currency } = useContext(CoinContext);
  const [allCoin1, setAllCoin1] = useState([]);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState('');

  const inputHandler = (event)=>{
    setInput(event.target.value);
    if (event.target.value === "")
      setDisplayCoin(allCoin1);
  }

  const searchHandler = async(event) =>{
    event.preventDefault();
    const coins = allCoin1.filter((item)=>{
      return item.name.toLowerCase().includes(input.toLowerCase());
    })
    setDisplayCoin(coins);
  }

  useEffect(()=>{
    fetchUserByUserName(userName)
      .then((data) => {
        setcoinList(data.coinList);
      })
      .catch(err => console.error(err));
  }, [userName]);

  useEffect(() => {
    if (!coinList || coinList.length === 0) {
      setAllCoin1([]);
      return;
    }
    let filteredCoins = [];
    coinList.forEach((coinId) => {
      allCoin.forEach((item) => {
        if (item.id === coinId) {
          filteredCoins.push(item);
        }
      });
    });
    setAllCoin1(filteredCoins);
  }, [coinList]);


  useEffect(() => {
    setDisplayCoin(allCoin1);  
  }, [allCoin1]);


  return (
    <div className="home">
      <div className="hero">
        <h3>Favorite Crypto</h3>
        <form onSubmit={searchHandler}>
          <input onChange={inputHandler} value={input} list='coin-list' type='text' placeholder='Search crypto...' required></input>

          <datalist id='coin-list'>
            {allCoin1.map((item, index)=>(
              <option key={index} value={item.name}></option>
            ))}
          </datalist>

          <button type='submit'>Search</button>
        </form>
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
          displayCoin.map((item, index)=>(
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

export default Following;
