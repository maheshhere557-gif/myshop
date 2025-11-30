import React, { useState } from 'react'
import "./homi.css"
import hlogo from "./assets/preview.png"

const Home = () => {

  return (<>
      <div className='home-body'>
        

        {/* <div className={`sidebar ${isopen ? "open" : " "}`}>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>contact</li>
          </ul>
        </div> */}
        <div className='up-bar'>
        <div className='home' onClick={()=> setisopen(isopen)}>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
   
        </div>
          <h1>Upto 50 % off For All</h1>
        </div>
        
        <div className='marquee'> 
          <marquee  behavior="" direction="left" loop ="">Hurry Up offer ending soon</marquee>
        </div>
        <div className='Products1'>
          <div className="product">
            <img src={hlogo} alt="" />
            <h4>$599</h4>
            <p>Mens Jacket </p>
          </div>
           <div className="product">
            <img src={hlogo} alt="" />
            <h4>$599</h4>
            <p>Mens Jacket </p></div>

            <div className="product">
              <img src={hlogo} alt="" />
              <h4>$599</h4>
            <p>Mens Jacket </p></div>
            <div className="product">
              <img src={hlogo} alt="" />
              <h4>$599</h4>
            <p>Mens Jacket </p></div>
          
        </div>
        {/* <div className='Products1'>
          <div className="product">1</div>
          <div className="product">2</div>
          <div className="product">3</div>
          <div className="product">4</div>
          
        </div>
        <div className='Products1'>
          <div className="product">1</div>
          <div className="product">2</div>
          <div className="product">3</div>
          <div className="product">4</div>
          
        </div>
        <div className='Products1'>
          <div className="product">1</div>
          <div className="product">2</div>
          <div className="product">3</div>
          <div className="product">4</div>
          
        </div> */}
      </div>
    </>
  )
}

export default Home
