import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login as authLogin } from '../store/authSlice';
import { Button, Input, Logo } from './index';
import { useDispatch } from 'react-redux';
import authService from '../appwrite/auth';
import { useForm } from 'react-hook-form';

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [error, setError] = useState('');

    const login = async (data) => {
        setError('');
        try {
            const session = await authService.login(data);
            if (session) {
                const userData = await authService.getCurrentUser();

                // Make sure userData is serializable before dispatching
                if (userData) {
                    const plainUserData = JSON.parse(JSON.stringify(userData));
                    dispatch(authLogin(plainUserData));
                    navigate('/');
                }
            }
        } catch (err) {
            console.error("Login error:", err);
            setError(err?.message || "Something went wrong");
        }
    };

    return (
        <div className='flex items-center justify-center w-full min-h-screen'>
            <div className='mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10'>
                <div className='mb-2 flex justify-center'>
                    <span className='inline-block w-full max-w-[100px]'>
                        <Logo width='100%' />
                    </span>
                </div>
                <h2 className='text-center text-2xl font-bold'>Sign in to your account</h2>
                <p className='mt-2 text-center text-base text-black/60'>
                    Don&apos;t have an account?&nbsp;
                    <Link to='/signup' className='font-medium text-primary hover:underline'>
                        Sign Up
                    </Link>
                </p>

                {error && <p className='text-red-600 mt-6 text-center'>{error}</p>}

                <form onSubmit={handleSubmit(login)} className='mt-8 space-y-5'>
                    <Input
                        label='Email:'
                        type='email'
                        placeholder='Enter your email'
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                                message: 'Email must be a valid address',
                            },
                        })}
                    />
                    {errors.email && <p className='text-red-500 text-sm'>{errors.email.message}</p>}

                    <Input
                        label='Password:'
                        type='password'
                        placeholder='Enter your password'
                        {...register('password', {
                            required: 'Password is required',
                        })}
                    />
                    {errors.password && <p className='text-red-500 text-sm'>{errors.password.message}</p>}

                    <Button type='submit' className='w-full'>
                        Sign in
                    </Button>
                </form>
            </div>
        </div>
    );
}

export default Login;
