import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const UserAPI = () => {
    const { token } = useAuth();
    const fetchUserByUserName = async (userName) => {
        try {
            const res = await axios.get('http://localhost:8081/users/' + userName, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
            });
            return res.data;
        } catch (error) {
            console.error('Error fetching user:', error);
        }
    };

    const updateUser = async (userData) => {
        try {
            const res = await axios.post('http://localhost:8081/users', userData, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
            });
            return res.data;
        } catch (error) {
            console.error('Error posting user:', error);
        }
    };
    return { fetchUserByUserName, updateUser };
}
export default UserAPI;