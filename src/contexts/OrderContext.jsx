import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const OrderContext = createContext();

const OrderContextProvider = (props) => {
  const [order, setOrder] = useState([]);


  const fetchAllOrder = async () => {
    try {
      const res = await axios.get('http://localhost:8081/getOrders');
      setOrder(res.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };


  // useEffect(() => {
  //   fetchAllOrder();
  // }, []); 

  const contextValue = {
    order, setOrder
  };

  return (
    <OrderContext.Provider value={contextValue}>
      {props.children}
    </OrderContext.Provider>
  );
};

export default OrderContextProvider;