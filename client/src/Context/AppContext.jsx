
import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export const AppContent = createContext();

export const AppContextProvider = (props) => {
    axios.defaults.withCredentials=true;

    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [isLoggedin, setIsLoggedin] = useState(false);
    const [userData, setUserData] = useState(null);

    // Get User Data
    const getUserData = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/user/data',
                { withCredentials: true }
            );

            if (data.success) {
                setUserData(data.userData);
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || error.message
            );
        }
    };

    // Check Authentication State
    const getAuthState = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/auth/is-auth',
                { withCredentials: true }
            );

            if (data.success) {
                setIsLoggedin(true);
                await getUserData();
            } else {
                setIsLoggedin(false);
                setUserData(null);
            }

        } catch (error) {
            setIsLoggedin(false);
            setUserData(null);
        }
    };

    // Check login state when application loads
    useEffect(() => {
        getAuthState();
    }, []);

    const value = {
        backendUrl,
        isLoggedin,
        setIsLoggedin,
        userData,
        setUserData,
        getUserData,
        getAuthState
    };

    return (
        <AppContent.Provider value={value}>
            {props.children}
        </AppContent.Provider>
    );
};
