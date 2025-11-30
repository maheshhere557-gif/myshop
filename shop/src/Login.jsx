import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from "axios"
import { useNavigate } from 'react-router-dom'
import logo from "./assets/preview.png"
import logoimg from "./assets/preview.png"

const Login = () => {
  const [email,setEmail]=useState()
  const [password,setPassword]=useState()
  const navigate=useNavigate()
 
  const handleSubmit=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:3000/Login',{email,password})
        .then(result=>{console.log(result)
          if (result.data==="success"){
            navigate('/Home')
          }
        })
        .catch(error=>console.log(error))
  }
  return (<>
    <img className='top-img' src={logo} alt="" />
    <div className='container'>
      <h2>Log In</h2>
      <form onSubmit={handleSubmit}> 
            <input type="email" placeholder='Email' onChange={(e)=>setEmail(e.target.value)} required/><br />
            <input type="password" placeholder='Password' onChange={(e)=>setPassword(e.target.value)} required  /><br />
            <br />
            <button>Submit</button>
        </form>
        <div className='container1'>
          <img  className='Mainlogo' src={logoimg} alt="" />
              <h3>Welcome To My Shop</h3>
        </div>
        new here
         <Link className='navlink' to="/Signup"> signup</Link>
      
    </div>
    </>
  )
}

export default Login
