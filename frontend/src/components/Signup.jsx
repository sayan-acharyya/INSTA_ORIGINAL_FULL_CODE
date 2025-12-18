import React, { useEffect, useState } from 'react'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import axios from 'axios';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
function Signup() {
    const [input, setInput] = useState({
        username: "",
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false);
    const { user } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const signupHandler = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            const res = await axios.post('http://localhost:5000/api/v1/user/register', input, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });
            if (res.data.success) {
                navigate("/login");
                toast.success(res.data.message);
                setInput({
                    username: "",
                    email: "",
                    password: ""
                })
            }
        } catch (error) {
            console.log("error in signUp", error);
            toast.error(error.response.data.message);

        } finally {
            setLoading(false);
        }
    }
    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }


    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [])
    return (
        <div className='flex items-center w-screen h-screen justify-center'>
            <form onSubmit={signupHandler} className='shadow-lg flex flex-col gap-5 p-8'>
                <div className='my-4'>
                    <h1 className='text-center font-bold  text-3xl d bg-gradient-to-r  from-rose-600 to-yellow-300 text-transparent bg-clip-text'> 𝒫𝒾𝓍𝓈𝓉𝒶 </h1>
                    <p className='text-md text-center text-gray-400 font-semibold'>Sign up and show off your world 💫</p>
                </div>
                <div>
                    <Label className="py-2 text-[18px]">Username</Label>
                    <Input
                        type="text"
                        name='username'
                        value={input.username}
                        onChange={changeEventHandler}
                        className='focus-visible:ring-transparent'
                        placeholder="Enter your username"
                    />
                </div>
                <div>
                    <Label className="py-2  text-[18px]">Email</Label>
                    <Input
                        type="email"
                        name='email'
                        value={input.email}
                        onChange={changeEventHandler}
                        className='focus-visible:ring-transparent'
                        placeholder="Enter your email"
                    />
                </div>
                <div>
                    <Label className="py-2  text-[18px]">Password</Label>
                    <Input
                        type="password"
                        name='password'
                        value={input.password}
                        onChange={changeEventHandler}
                        className='focus-visible:ring-transparent'
                        placeholder="Enter your password"
                    />
                </div>

                {
                    loading ? (
                        <Button>
                            <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                            Please wait
                        </Button>
                    ) : (
                        <Button type='submit' className="text-white font-semibold rounded-lg bg-gradient-to-r from-pink-500 to-yellow-400  transition-all duration-300">Signup</Button>
                    )
                }
                <span className='text-center text-sm'>Already have an account? <Link to="/login" className='text-blue-600'>Login</Link></span>
            </form>


        </div>
    )
}

export default Signup