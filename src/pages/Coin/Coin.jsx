import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CoinContext } from '../../contexts/CoinContext';
import LineChart from '../../components/LineChart/LineChart';
import './Coin.css'
import { Link } from 'react-router-dom';
import UserAPI from '../../api/UserAPI';

const Coin = () => {
  const userName = localStorage.getItem("userName");
  const { fetchUserByUserName } = UserAPI();
  const { updateUser} = UserAPI();
  const [userData, setUserData] = useState({});
  const [coinList, setCoinList] = useState([]);
  const {coinID} = useParams();
  const [coinData, setCoinData] = useState();
  const [historyData, setHistoryData] = useState();
  const {currency} = useContext(CoinContext);
  const [isChecked, setIsChecked] = useState(false);
  const [message, setMessage] = useState("");
  const [time, setTime] = useState(7);

  const handleCheckboxChange = (e) => {    
    if (isChecked){
      setIsChecked(false);
      setMessage("Removed from following coins");
    }
    else{
      setIsChecked(true);
      setMessage("Added to following coins");
    }
  };

  const timeHandler = (e)=>{
    switch (e.target.value){
      case "7":{
        setTime(7);
        break;
      }
      case "15":{
        setTime(15);
        break;
      }
      case "30":{
        setTime(30);
        break;
      }
      default:{
        setTime(7);
        break;
      }
    }
  }

  const fetchCoinData = async()=>{
    const options = {
      method: 'GET',
      headers: {accept: 'application/json', 'x-cg-demo-api-key': 'CG-pM49HAggQMjvibpWYmsvnpN7'}
    };
    
  fetch(`https://api.coingecko.com/api/v3/coins/${coinID}`, options)
      .then(response => response.json())
      .then(response => setCoinData(response))
      .catch(err => console.error(err));
  }

  const fetchHistoryData = async()=>{
    const options = {
      method: 'GET',
      headers: {accept: 'application/json', 'x-cg-demo-api-key': 'CG-pM49HAggQMjvibpWYmsvnpN7'}
    };
    
    fetch(`https://api.coingecko.com/api/v3/coins/${coinID}/market_chart?vs_currency=${currency.name}&days=${time}&interval=daily`, options)
      .then(response => response.json())
      .then(response => setHistoryData(response))
      .catch(err => console.error(err));
  }

  const checkFollowed = async() => {
    fetchUserByUserName(userName)
      .then(res => {
        setUserData(res);
        setCoinList(res.coinList);
        if (res.coinList) {
          res.coinList.map(coinId => {
            if (coinId === coinID) {
              setIsChecked(true);
            }
          });
        }
      })
      .catch(err => console.error(err));  
  }

  const updateUserCoins = () => {
    let tempList;
    if (isChecked){
      if (!coinList)
        tempList = [coinID];
      else
        coinList.includes(coinID) ? tempList = coinList : tempList = [...coinList, coinID];
    }
    else{
      tempList = coinList.filter(coinId => coinId !== coinID);
    }
    setCoinList(tempList);

    let userDataToUpdate = {
      "id": userData.id,
      "userName": userData.userName,
      "passWord": userData.passWord,
      "name": userData.name,
      "role": userData.role,
      "coinList": tempList,
      "assets": userData.assets
    }
    console.log(tempList);
    if (tempList.length > 0){
      updateUser(userDataToUpdate);
    }
  };

  useEffect(()=>{
    fetchCoinData();
    fetchHistoryData();
  },[currency,time]);

  useEffect(()=>{
    checkFollowed();
  }, [])

  useEffect(() => {
    updateUserCoins();
  }, [isChecked]);

if(coinData && historyData){
  return (
    <div className="coin">
      <div className='coin-name'>
        <img src={coinData.image.large} alt="" />
        <p><b> {coinData.name + " - " +  coinData.symbol.toUpperCase()} </b></p>
        <button className='button' onClick={handleCheckboxChange}>
        <input
          type="checkbox"
          checked={isChecked} 
          onChange={handleCheckboxChange}
        />
        Favorite
        </button>

        <Link to={`/trade/${coinID}`}>
          <button className='button'>
            Trade This
          </button>
        </Link>

      <div className="modal1">
        <div className="modal-content">
          <p>{message}</p>
        </div>
      </div>
      </div>
      <div className="coin-chart">
        <LineChart historyData={historyData}></LineChart>
      </div>
      <div className='heroo'> 
      <select style={{borderRadius:"5px", padding:"5px", width:"80px", margin:"15px 47.5% "}} title='time' onChange={timeHandler}>
                <option value="7">7 days</option>
                <option value="15">15 days</option>      
                <option value="30">30 days</option>         
      </select>
      </div>
      
      <div className="coin-info">
        <ul>
          <li>Crypto Market Rank</li>
          <li>{coinData.market_cap_rank}</li>
        </ul>
        <ul>
          <li>Current Price</li>
          <li>{currency.symbol} {coinData.market_data.current_price[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>All Time Highest</li>
          <li>{currency.symbol} {coinData.market_data.ath[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>ATH Change Percentage</li>
          <li>{coinData.market_data.ath_change_percentage[currency.name]} %</li>
        </ul>
        <ul>
          <li>ATH Date</li>
          <li>{coinData.market_data.ath_date[currency.name]}</li>
        </ul>
        <ul>
          <li>Market Cap</li>
          <li>{currency.symbol} {coinData.market_data.market_cap[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24H Change</li>
          <li>{currency.symbol} {coinData.market_data.price_change_24h_in_currency[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24h Highest</li>
          <li>{currency.symbol} {coinData.market_data.high_24h[currency.name].toLocaleString()}</li>
        </ul>
        <ul>
          <li>24h Lowest</li>
          <li>{currency.symbol} {coinData.market_data.low_24h[currency.name].toLocaleString()}</li>
        </ul>
      </div>
    </div>
  )
}  
}

export default Coin 
