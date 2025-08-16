import axios from 'axios';

const AuthAPI = ()=>{
    const login = async (userData) => {
    try {
      const res = await axios.post('http://localhost:8081/auth/login', userData);
      return res.data;
    } catch (error) {
        console.error('Error receiving token:', error);
    }};

    const register = async (userData) => {
    try {
      const res = await axios.post('http://localhost:8081/auth/register', userData);
      return res.data;
    } catch (error) {
        console.error('Error registering user:', error);
    }};
    
    return { login, register };
}

export default AuthAPI;


