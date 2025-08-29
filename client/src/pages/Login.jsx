import React, { useState} from 'react';
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useNavigate } from 'react-router-dom';
import fetchUserDetails from '../utils/fetchUserDetails';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../store/userSlice';


const Login = () => {
    const [data, setData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
  

    const navigate = useNavigate();
    const dispatch = useDispatch();

   

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData((preve) => ({ ...preve, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
     

      

        try {
            const response = await Axios({ ...SummaryApi.login, data: data });

            if (response.data.error) {
                toast.error(response.data.message);
               
            }

            if (response.data.success) {
                toast.success(response.data.message);
              
                
                localStorage.setItem('accesstoken', response.data.data.accesstoken);
                localStorage.setItem('refreshToken', response.data.data.refreshToken);

                const userDetails = await fetchUserDetails();
                dispatch(setUserDetails(userDetails.data));
                
                setTimeout(() => navigate("/"), 1500); // Wait for the success message to be seen
            }
        } catch (error) {
            AxiosToastError(error);
           
        }
    };

    return (
        <section 
            className='min-h-[calc(100vh-120px)] flex items-center justify-center p-4 bg-cover bg-center'
           
        >
            <div className='relative w-full max-w-md mx-auto'>
               
               

                {/* Login Card */}
                <div className='relative z-10 bg-white/80 backdrop-blur-md my-4 rounded-xl p-8 shadow-2xl'>
                    
                  
                    

                    <h1 className='text-3xl font-bold text-center text-slate-800 -mt-4'>Welcome Back!</h1>
                    
                    <form className='grid gap-4 mt-6' onSubmit={handleSubmit}>
                        <div className='grid gap-1'>
                            <label htmlFor='email'>Email:</label>
                            <input type='email' id='email' className='bg-white/70 p-2 border border-slate-300 rounded outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-600' name='email' value={data.email} onChange={handleChange} placeholder='Enter your email' required />
                        </div>
                        <div className='grid gap-1'>
                            <label htmlFor='password'>Password:</label>
                            <div className='bg-white/70 p-2 border border-slate-300 rounded flex items-center focus-within:border-slate-600 focus-within:ring-1 focus-within:ring-slate-600'>
                                <input type={showPassword ? "text" : "password"} id='password' className='w-full outline-none bg-transparent' name='password' value={data.password} onChange={handleChange} placeholder='Enter your password' required />
                                <div onClick={() => setShowPassword(p => !p)} className='cursor-pointer text-slate-500 hover:text-slate-700'>{showPassword ? <FaRegEye /> : <FaRegEyeSlash />}</div>
                            </div>
                            <Link to={"/forgot-password"} className='block w-fit ml-auto text-sm text-slate-600 hover:text-slate-900 hover:underline'>Forgot password?</Link>
                        </div>

                        <button className='w-full text-white py-2.5 rounded-md font-semibold tracking-wide transition-all bg-slate-600 hover:bg-slate-700 shadow-lg hover:shadow-xl'>
                            Login
                        </button>
                    </form>

                    <p className='mt-6 text-center text-sm text-slate-700'>
                        Don't have an account? <Link to={"/register"} className='font-semibold text-slate-700 hover:text-slate-800 hover:underline'>Register</Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Login;