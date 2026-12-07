
import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../Context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Navbar = () => {

    const navigate = useNavigate()
    const [showMenu, setShowMenu] = useState(false)

    const {
        userData,
        backendUrl,
        setUserData,
        setIsLoggedin
    } = useContext(AppContent)

    const sendVerificationOtp=async()=>{
      try{
        axios.defaults.withCredentials=true;

        const {data}=await axios.post(backendUrl+'/api/auth/send-verify-otp')

        if(data.success){
          navigate('/email-verify')
          toast.success(data.message)
        }else{
          toast.error(data.message)
        }
      }catch(error){
        toast.error(error.message)

      }
    }

    // Logout Function
    const logout = async () => {
        try {
            const { data } = await axios.post(
                backendUrl + '/api/auth/logout',
                {},
                { withCredentials: true }
            )

            if (data.success) {
                setIsLoggedin(false)
                setUserData(null)
                setShowMenu(false)

                toast.success('Logged out successfully')

                navigate('/', { replace: true })
            } else {
                toast.error(data.message || 'Logout failed')
            }

        } catch (error) {
            console.error('Logout error:', error)
            toast.error(
                error.response?.data?.message || error.message
            )
        }
    }

    return (
        <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0'>

            {/* Logo */}
            <img
                onClick={() => navigate('/')}
                src={assets.logo}
                alt="Logo"
                className='w-28 sm:w-32 cursor-pointer'
            />

            {/* Profile Section */}
            {userData && userData.name ? (

                <div className='relative'>

                    {/* Profile Avatar */}
                    <div
                        onClick={() => setShowMenu(!showMenu)}
                        className='w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 text-white font-semibold cursor-pointer'
                    >
                        {userData.name[0].toUpperCase()}
                    </div>

                    {/* Dropdown Menu */}
                    {showMenu && (
                        <div className='absolute right-0 top-12 z-50 bg-white shadow-lg rounded-md w-36 py-2 text-gray-700'>

                            {/* Verify Email */}
                            {!userData.isAccountVerified && (
                                <button
                                    onClick={sendVerificationOtp}
                                  
                                    className='w-full text-left px-4 py-2 hover:bg-gray-100'
                                >
                                    Verify Email
                                </button>
                            )}

                            {/* Logout */}
                            <button
                                type='button'
                                onClick={logout}
                                className='w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer'
                            >
                                Logout
                            </button>

                        </div>
                    )}

                </div>

            ) : (

                /* Login Button */
                <button
                    onClick={() => navigate('/login')}
                    className='flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100'
                >
                    Login
                    <img src={assets.arrow_icon} alt="" />
                </button>

            )}

        </div>
    )
}

export default Navbar
