import axios from "axios";

// login and the signup services will be handle over here 

const api = axios.create({
    baseURL : "http://localhost:8000/api",
    withCredentials : true
})

export const signupUser = async (userData) => {
    try {

        const response = await api.post(
            "/auth/signup",
            userData
        )
        console.log("signup success");
        return response.data;
        
    } catch (error) {
        console.log(error);
        console.log('Error Details', error.response?.data || error.message)
    }
}


export const LoginUser = async (userData) => {
     try {
        const response = await api.post(
            "/auth/login",
             userData
        )

        console.log("login Success", response.data);
        return response.data
     } catch (error) {
        console.log(error);
        console.log('Error Details', error.response?.data || error.message)
     }
}


export const GetMe = async () => {
    try {
        const response = await api.get("/auth/get-me")
        return response.data;
    } catch (error) {
        console.log("error Details", error.response?.data || error.message);
    }
}