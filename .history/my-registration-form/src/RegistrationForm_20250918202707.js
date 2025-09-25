// src/RegistrationForm.js

import React, { useState } from 'react';

const RegistrationForm = () => {
    // State to hold form data
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    // State to hold validation errors
    const [errors, setErrors] = useState({});
    
    // State to track successful submission
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Function to validate the form data
    const validate = () => {
        let tempErrors = {};
        
        // Username validation
        if (!formData.username) tempErrors.username = "Username is required.";
        else if (formData.username.length < 3) tempErrors.username = "Username must be at least 3 characters long.";

        // Email validation
        if (!formData.email) tempErrors.email = "Email is required.";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email is not valid.";

        // Password validation
        if (!formData.password) tempErrors.password = "Password is required.";
        else if (formData.password.length < 8) tempErrors.password = "Password must be at least 8 characters long.";
        else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(formData.password)) {
            tempErrors.password = "Password must include uppercase, lowercase, number, and special character.";
        }

        // Confirm Password validation
        if (!formData.confirmPassword) tempErrors.confirmPassword = "Please confirm your password.";
        else if (formData.password !== formData.confirmPassword) tempErrors.confirmPassword = "Passwords do not match.";
        
        setErrors(tempErrors);
        
        // Return true if there are no errors
        return Object.keys(tempErrors).length === 0;
    };

    // Handler for input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Handler for form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            console.log("Form Submitted Successfully!", formData);
            setIsSubmitted(true);
            // Here you would typically send the data to a server
        } else {
            console.log("Validation Failed!", errors);
        }
    };

    return (
        <div className="form-container">
            {isSubmitted ? (
                <div className="success-message">
                    <h2>✅ Registration Successful!</h2>
                    <p>Thank you for signing up. Please check your email to verify your account.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} noValidate>
                    <h2>Create an Account</h2>
                    
                    <div className="form-group">
                        <label>Username</label>
                        <input 
                            type="text" 
                            name="username" 
                            value={formData.username}
                            onChange={handleChange}
                            className={errors.username ? 'input-error' : ''}
                        />
                        {errors.username && <p className="error-message">{errors.username}</p>}
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input 
                            type="email" 
                            name="email" 
                            value={formData.email}
                            onChange={handleChange}
                            className={errors.email ? 'input-error' : ''}
                        />
                        {errors.email && <p className="error-message">{errors.email}</p>}
                    </div>
                    
                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            name="password" 
                            value={formData.password}
                            onChange={handleChange}
                            className={errors.password ? 'input-error' : ''}
                        />
                        {errors.password && <p className="error-message">{errors.password}</p>}
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input 
                            type="password" 
                            name="confirmPassword" 
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={errors.confirmPassword ? 'input-error' : ''}
                        />
                        {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}
                    </div>
                    
                    <button type="submit" className="submit-btn">Register</button>
                </form>
            )}
        </div>
    );
};

export default RegistrationForm;