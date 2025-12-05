import { useState } from 'react';
import './Loginsign.css'
import React from "react";``


import user_icon from '../Assests/person.png'
import email_icon from '../Assests/email.png'
import password_icon from '../Assests/password.png'

const Loginsign = () => {

    const[action,setAction] = useState("Sign Up");

    return (
        <div className="container">
            <div className="header">
                <div className="text">{action}</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                {action==="Login"?<div></div>:<div className="input">
                    <img src={user_icon} alt="" />
                    <input placeholder="Name" type="text" />
                </div>}
                
                <div className="input">
                    <img src={email_icon} alt="" />
                    <input placeholder="Email Id" type="email" />
                </div>
                <div className="input">
                    <img src={password_icon} alt="" />
                    <input placeholder="password" type="password" />
                </div>
            </div>
            {action==="Sign Up"?<div></div>:<div className="forgot-password">Lost Password?<span>Click Here!</span></div>}
            
            <div className="submit-container">
                <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sign Up")}}>Sign Up</div>
                <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Login</div>
                
            </div>
        </div>
    )
}

export default Loginsign;