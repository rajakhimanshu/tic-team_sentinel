import React, { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { pageVariants, cardContainerVariants } from '../animations/variants'
import { useLanguage } from '../hooks/useLanguage.js'
import '../styles/auth.scss'
import authBg from '../assets/auth.png'
import logo from '../assets/logo.png'

const Signup = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { t } = useLanguage() // ✅ Use translations
    const selectedLanguage = location.state?.selected
    const [showPassword, setShowPassword] = useState(false)
    const [role, setRole] = useState('user') // 'user' or 'employee'
    
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        gender: '',
        aadhar: '',
        mobile: '',
        otp: '',
        pincode: '',
        name: '',
        address: ''
    })

    const togglePassword = () => setShowPassword(!showPassword)

    const handleChange = (e) => {
        const { name, value } = e.target
        if (name === 'mobile' && value.length > 10) return
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(`${role} registration submitted:`, formData)
        navigate('/verification', { state: { role } })
    }

    const isMobileValid = formData.mobile.length === 10

    const MotionMain = motion.main

    return (
        <MotionMain
            className="auth-page"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            <div className="bg-orb orb-1" />
            <div className="bg-orb orb-2" />

            <div className="auth-card">
                <div className="hero">
                    <img src={authBg} alt="Authentication" className="hero-img" />
                    <div className="hero-overlay" />
                </div>
                <div className="card-body">
                    <div className="form-header">
                        <img src={logo} alt="Logo Background" className="logo-bg-img" />
                        <div className="brand-wrapper">
                            <h2 className="playfair-font">{t('createAccount')}</h2>
                        </div>

                        <div className="role-selector">
                            <div 
                                className={`role-option ${role === 'user' ? 'active' : ''}`}
                                onClick={() => setRole('user')}
                            >
                                <i className="fas fa-user"></i>
                                <span>{t('user')}</span>
                            </div>
                            <div 
                                className={`role-option ${role === 'employee' ? 'active' : ''}`}
                                onClick={() => setRole('employee')}
                            >
                                <i className="fas fa-user-tie"></i>
                                <span>{t('employee')}</span>
                            </div>
                        </div>
                    </div>

                    <motion.form 
                        className="auth-form" 
                        onSubmit={handleSubmit}
                        variants={cardContainerVariants}
                        initial="initial"
                        animate="animate"
                        key={role}
                    >
                        <AnimatePresence mode="wait">
                            {role === 'user' ? (
                                <motion.div 
                                    key="user-fields"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="fields-grid"
                                >
                                    <div className="input-group full-width">
                                        <label htmlFor="username"><i className="fas fa-user"></i> {t('username')}</label>
                                        <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} placeholder={t('username')} required />
                                        <small className="helper-text">{t('enterYourUnique')}</small>
                                    </div>

                                    <div className="input-group">
                                        <label htmlFor="mobile"><i className="fas fa-phone"></i> {t('phoneNumber')}</label>
                                        <div className="mobile-input-container">
                                            <input type="tel" id="mobile" name="mobile" value={formData.mobile} onChange={handleChange} placeholder={t('phoneNumber')} required />
                                            {isMobileValid && (
                                                <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} type="button" className="send-otp-btn">
                                                    <i className="fas fa-arrow-down" style={{ color: "rgb(252, 255, 254)" }}></i>
                                                </motion.button>
                                            )}
                                        </div>
                                        <small className="helper-text">{t('exactly10Digits')}</small>
                                    </div>

                                    <div className="input-group">
                                        <label htmlFor="pincode"><i className="fas fa-map-marker-alt"></i> {t('pinCode')}</label>
                                        <input type="text" id="pincode" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="400001" required />
                                    </div>

                                    <AnimatePresence>
                                        {isMobileValid && (
                                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="input-group full-width">
                                                <label htmlFor="otp"><i className="fas fa-key"></i> {t('otpCode')}</label>
                                                <input type="text" id="otp" name="otp" value={formData.otp} onChange={handleChange} placeholder={t('otpCode')} required />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="input-group full-width">
                                        <label htmlFor="aadhar"><i className="fas fa-id-card"></i> {t('aadhar')}</label>
                                        <input type="text" id="aadhar" name="aadhar" value={formData.aadhar} onChange={handleChange} placeholder="XXXX-XXXX-XXXX" required />
                                        <small className="helper-text">{t('enterYour12Digit')}</small>
                                    </div>

                                    <div className="input-group full-width">
                                        <label htmlFor="gender"><i className="fas fa-venus-mars"></i> {t('gender')}</label>
                                        <select id="gender" name="gender" value={formData.gender} onChange={handleChange} required className="gender-select">
                                            <option value="" disabled>{t('chooseYourGender')}</option>
                                            <option value="male">{t('male')}</option>
                                            <option value="female">{t('female')}</option>
                                        </select>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="employee-fields"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="fields-grid"
                                >
                                    <div className="input-group">
                                        <label htmlFor="name"><i className="fas fa-signature"></i> {t('fullName')}</label>
                                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder={t('fullName')} required />
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="username"><i className="fas fa-user-circle"></i> {t('username')}</label>
                                        <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} placeholder={t('username')} required />
                                    </div>

                                    <div className="input-group full-width">
                                        <label htmlFor="gender"><i className="fas fa-venus-mars"></i> {t('gender')}</label>
                                        <select id="gender" name="gender" value={formData.gender} onChange={handleChange} required className="gender-select">
                                            <option value="" disabled>{t('chooseYourGender')}</option>
                                            <option value="male">{t('male')}</option>
                                            <option value="female">{t('female')}</option>
                                        </select>
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="password"><i className="fas fa-lock"></i> {t('password')}</label>
                                        <div className="password-wrapper">
                                            <input type={showPassword ? "text" : "password"} id="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••" required />
                                            <button type="button" className="eye-icon" onClick={togglePassword}><i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} /></button>
                                        </div>
                                    </div>
                                    <div className="input-group">
                                        <label htmlFor="pincode"><i className="fas fa-map-pin"></i> {t('pinCode')}</label>
                                        <input type="text" id="pincode" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="400001" required />
                                    </div>

                                    <div className="input-group">
                                        <label htmlFor="mobile"><i className="fas fa-mobile-alt"></i> {t('phoneNumber')}</label>
                                        <div className="mobile-input-container">
                                            <input type="tel" id="mobile" name="mobile" value={formData.mobile} onChange={handleChange} placeholder="10 Digits" required />
                                            {isMobileValid && (
                                                <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} type="button" className="send-otp-btn">
                                                    <i className="fas fa-arrow-down" style={{ color: "rgb(252, 255, 254)" }}></i>
                                                </motion.button>
                                            )}
                                        </div>
                                    </div>

                                    <div className="input-group">
                                        <label htmlFor="aadhar"><i className="fas fa-id-badge"></i> {t('aadhar')}</label>
                                        <input type="text" id="aadhar" name="aadhar" value={formData.aadhar} onChange={handleChange} placeholder="XXXX-XXXX-XXXX" required />
                                    </div>

                                    <AnimatePresence>
                                        {isMobileValid && (
                                            <motion.div 
                                                initial={{ opacity: 0, height: 0, marginTop: 0 }} 
                                                animate={{ opacity: 1, height: 'auto', marginTop: 8 }} 
                                                exit={{ opacity: 0, height: 0, marginTop: 0 }} 
                                                className="input-group full-width"
                                            >
                                                <label htmlFor="otp"><i className="fas fa-key"></i> {t('otpCode')}</label>
                                                <input type="text" id="otp" name="otp" value={formData.otp} onChange={handleChange} placeholder={t('otpCode')} required />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="input-group full-width">
                                        <label htmlFor="address"><i className="fas fa-home"></i> {t('address')}</label>
                                        <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} placeholder={t('address')} required />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.button 
                            type="submit" 
                            className="submit-btn full-width"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {t('continue')}
                        </motion.button>
                    </motion.form>

                    <div className="links">
                        <Link to="/login">{t('forgotPassword')}</Link>
                        <p>{t('alreadyHaveAccount')} <Link to="/login">{t('login')}</Link></p>
                        {selectedLanguage && <p className="selected-lang">Language: {selectedLanguage}</p>}
                    </div>
                </div>
            </div>
        </MotionMain>
    )
}

export default Signup
