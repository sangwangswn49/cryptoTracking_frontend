import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const OrderAPI = () => {
    const { token } = useAuth();
    const fetchOrdersByUserName = async (userName) => {
        try {
            const res = await axios.get('http://localhost:8081/orders/' + userName, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
            });
            return res.data;
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const createOrder = async (orderData) => {
        try {
            const res = await axios.post('http://localhost:8081/orders', orderData,{
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
            });
            return res;
        } catch (error) {
            console.error('Error creating order:', error);
        }
    }
    return { fetchOrdersByUserName, createOrder }
}
export default OrderAPI;