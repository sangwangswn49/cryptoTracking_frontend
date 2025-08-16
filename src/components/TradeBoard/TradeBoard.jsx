import './TradeBoard.css'
import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';  
import { CoinContext } from '../../contexts/CoinContext';
import OrderAPI from '../../api/OrderAPI';

export default function TradeBoard(){
    const { createOrder } = OrderAPI();
    const userName = localStorage.getItem("userName");
    const {coinID} = useParams();
    const [coinData, setCoinData] = useState();
    const [quantity, setquantity] = useState(0);
    const [type, setType] = useState('BUY');
    const {currency} = useContext(CoinContext);
    const [message, setMessage] = useState("");
    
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

    const quantityHandler = (e)=>{
      setquantity(e.target.value);  
      setMessage("");   
    }

    const typeHandler = (e)=>{
      setType(e.target.value);   
      setMessage("");
    }

    const handleTrade = () => {
      if (quantity <= 0) {
        setMessage("Please enter a valid quantity.");
        return;
      }
      
      const orderData = {
        coinId: coinID,
        userName: userName,
        type: type,
        price: coinData.market_data.current_price[currency.name],
        quantity: parseFloat(quantity),
        status: 'PENDING'
      };

      createOrder(orderData)
        .then(response => {
          if (response.status === 201) {
            setMessage("Order created successfully!");
          }
          else {
            setMessage("Failed to create order.");
          }
        })
        .catch(error => {
          console.error('Error creating order:', error);
          setMessage("An error occurred while creating the order.");
        });
    }

    useEffect(()=>{
        fetchCoinData();
    }, []);

  if(coinData){
    return( 
        <div className="crypto-container">
          <h1>Crypto trading</h1>
          <div className="crypto-info">
            <img src={coinData.image.large} alt="" />
            <p><b> {coinData.name + " - " +  coinData.symbol.toUpperCase()} </b></p>
          </div>
          <p>
            {currency.symbol} {coinData.market_data.current_price[currency.name].toLocaleString()}
          </p>
          <div className='align'>
            <div className="input-container">
              <input className='inputt' onChange={quantityHandler} value={quantity} type="number" placeholder="Enter trading quantity here..." required/>
            </div>
            <select title='order-type' onChange={typeHandler} >
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>             
            </select>
          </div>
          <button className='btn' onClick={handleTrade}>Trade</button>
          <div >
            <p>{message}</p>
          </div>
        </div>
    );
  }   
}