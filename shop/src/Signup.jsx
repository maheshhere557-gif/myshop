import React, { useEffect } from 'react';
import { useState } from 'react';
import { Link } from "react-router-dom";
import axios from "axios"
import './signup.css'
import { useNavigate } from 'react-router-dom';
import logo from "./assets/preview.png"
import logoimg from "./assets/preview1.png"

const Signup = () => {
    const [name,setName]=useState()
    const [email,setEmail]=useState()
    const [password,setPassword]=useState()
    const navigate=useNavigate()

    const [confirmPass,setconfirmpass]=useState('')
    const[matchmessage,setmatchmessage]=useState('')
    
    useEffect(() => {
      if(password===''){
        setmatchmessage('')
      }
      else if (password===confirmPass){
        setmatchmessage("Matched")
      }
      else{
        setmatchmessage("!!!")
      }
      })  

    

    const handleSubmit=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:3000/Signup',{name,email,password})
        .then(result=>console.log(result))
        navigate('/Login')
        .catch(error=>console.log(error))
    }

      

    return (
    <> <img className='top-img' src={logo} alt="" />
 
    <div className='container'>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input id="name" type="text" placeholder='Username' onChange={(e) => setName(e.target.value)} required  autoComplete="given-name"/><br />
        <input  id='email' type="email" placeholder='email' onChange={(e) => setEmail(e.target.value)} required autoComplete="off"/><br />
        <input id="password" type="password" placeholder='password' onChange={(e) => setPassword(e.target.value)} required /><br />
        <input id="cpassword" type="Password"  placeholder='Confirm Password' onChange={(e)=>setconfirmpass(e.target.value)} />
       
    <p 
      id="message" 
      className={password === confirmPass ? 'success' : 'error'}>{matchmessage}
    </p>

        <button>Register</button><br />
      </form>
      <p>Already have an account  <Link className='navlink' to="/Login">Log In</Link>
      </p>
      <div className='container1'>
           <img  className='Mainlogo' src={logoimg} alt="" />
         <h3>Welcome To My Shop</h3>
      </div>

    </div>
    </>
  )
}

export default Signup
