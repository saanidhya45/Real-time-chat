import { useContext, useEffect } from "react";
import AuthContext from "../context/auth.context";
import { LoginUser, signupUser , GetMe} from "../services/auth.api";
import { data } from "react-router-dom";

export const useAuth = () => {
    const context = useContext(AuthContext);
    const {user, setUser, loading, setLoading} = context;

    if (!context) {
        throw new Error(
            "useAuth must be used within an AuthProvider"
        );
    }

    const handleUserLogin = async ({email, password}) => {
        try {
            setLoading(true);
            const data = await LoginUser({email, password});
            setUser(data.user);
        } catch (error) {
            
        }finally{
            setLoading(false);
        }
    }

    const handleUserSignup = async ({username, email, password}) => {
        try {

            setLoading(true);
            const data = await signupUser({username, email, password});
            setUser(data.user);
            
        } catch (error) {
            
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        const getAndSetUser = async () => {
 
            try {
                const data = await GetMe();
                setUser(data.user)
            } catch (error) {
                
            }finally{
                setLoading(false);
            }
        }
        getAndSetUser();
    
    },[])

    return {handleUserLogin, loading, user, handleUserSignup};
}