// src/RegistrationForm.js

import React, { useState } from 'react';

const RegistrationForm = () => {
    // (Your state logic remains the same - no changes needed here)
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = () => { /* ... your validation logic is unchanged ... */
        let tempErrors = {};
        if (!formData.username) tempErrors.username = "Username is required.";
        if (!formData.email) tempErrors.email = "Email is required.";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email is not valid.";
        if (!formData.password) tempErrors.password = "Password is required.";
        else if (formData.password.length < 8) tempErrors.password = "Password must be at least 8 characters long.";
        if (formData.password !== formData.confirmPassword) tempErrors.confirmPassword = "Passwords do not match.";
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };
    const handleChange = (e) => { /* ... unchanged ... */
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
    const handleSubmit = (e) => { /* ... unchanged ... */
        e.preventDefault();
        if (validate()) {
            setIsSubmitted(true);
        }
    };


    // The main change is in the JSX structure below
    return (
        <div className="signup-container">
            {/* Form Section */}
            <div className="form-section">
                <div className="form-header">
                    <h2>found!</h2>
                    <h1>Sign Up <span className="highlight">As Influencer</span></h1>
                    <p className="info-text">
                        The app is currently in alpha mode and not accepting new user signups.
                    </p>
                </div>

                {isSubmitted ? (
                    <div className="success-message">
                        <h2>✅ Registration Successful!</h2>
                        <p>Thank you for signing up.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} noValidate>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="sayapal@found.com"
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

                        <p className="signin-link">
                            Have an account? <a href="#signin">Sign In</a>
                        </p>
                    </form>
                )}
            </div>

            {/* Illustration Section */}
            <div className="illustration-section">
                <img src="/images/signup-illustration.svg" alt="Sign Up Illustration" />
            </div>
        </div>
    );
};

export default RegistrationForm;