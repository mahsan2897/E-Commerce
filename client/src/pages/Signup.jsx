import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import api from '../lib/axios';

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  age: z.coerce.number().min(18, "You must be at least 18 years old").max(50, "Age must be at most 50"),
  gender: z.string().refine(val => ['male', 'female', 'other'].includes(val), "Please select a valid gender"),
  role: z.string().refine(val => ['user', 'admin'].includes(val), "Please select a valid role").optional().default('user')
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

export default function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      role: 'user',
      gender: 'male'
    }
  });

  const onSubmit = async (data) => {
    setError('');
    try {
      console.log('Submitting signup with data:', data);
      const response = await api.post('/auth/signup', {
          name: data.name,
          email: data.email,
          password: data.password,
          age: data.age,
          gender: data.gender,
          role: data.role || 'user'
      });
      
      console.log('Signup successful:', response.data);
      // Store user data in localStorage for the admin dashboard
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      navigate('/login');
    } catch (err) {
      console.error('Signup error:', err);
      console.error('Error response:', err.response?.data);
      const errorMsg = err.response?.data?.error || err.response?.data?.message || err.message || 'Signup failed. Please try again.';
      setError(errorMsg);
    }
  };

  return (
    <div className="w-full">
        <h2 className="text-3xl font-bold font-display text-[var(--color-primary)] mb-2 text-center">Create Account</h2>
        <p className="text-center text-gray-500 mb-8">Join our community.</p>
        
        {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">
                {error}
            </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
             <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input 
                    {...register('name')} 
                    placeholder="John Doe" 
                    className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input 
                    {...register('email')} 
                    placeholder="name@example.com" 
                    className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Age</label>
                <Input 
                    type="number" 
                    {...register('age')} 
                    placeholder="25" 
                    className={errors.age ? "border-red-500" : ""}
                />
                {errors.age && <p className="text-xs text-red-500">{errors.age.message}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Gender</label>
                <select 
                    {...register('gender')} 
                    className={`w-full p-2 border rounded ${errors.gender ? "border-red-500" : "border-gray-300"}`}
                >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
                {errors.gender && <p className="text-xs text-red-500">{errors.gender.message}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Account Type</label>
                <select 
                    {...register('role')} 
                    className={`w-full p-2 border rounded ${errors.role ? "border-red-500" : "border-gray-300"}`}
                >
                    <option value="user">Regular User</option>
                    <option value="admin">Admin (Sells Products)</option>
                </select>
                {errors.role && <p className="text-xs text-red-500">{errors.role.message}</p>}
                <p className="text-xs text-gray-500 mt-1">
                  Admin accounts can manage and sell products.
                </p>
            </div>
            
            <div className="space-y-2">
                <label className="text-sm font-medium">Password</label>
                <Input 
                    type="password" 
                    {...register('password')} 
                    placeholder="••••••••" 
                    className={errors.password ? "border-red-500" : ""}
                />
                {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
                <p className="text-xs text-gray-500 mt-1">
                  Password must have: 8+ chars, uppercase, lowercase, number & special character (@, $, !, etc)
                </p>
            </div>

             <div className="space-y-2">
                <label className="text-sm font-medium">Confirm Password</label>
                <Input 
                    type="password" 
                    {...register('confirmPassword')} 
                    placeholder="••••••••" 
                    className={errors.confirmPassword ? "border-red-500" : ""}
                />
                {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword.message}</p>}
            </div>

            <Button type="submit" className="w-full mt-2" disabled={isSubmitting}>
                {isSubmitting ? "Creating Account..." : "Create Account"}
            </Button>
        </form>

        <div className="mt-6 text-center text-sm">
            <span className="text-gray-500">Already have an account? </span>
            <Link to="/login" className="font-bold text-[var(--color-primary)] hover:underline">
                Sign in
            </Link>
        </div>
    </div>
  );
}
