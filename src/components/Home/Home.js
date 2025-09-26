import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div >
        <div className='card'>
            <div className='details'>
                <p>Hot Recipes</p>
                <h1>Spicy Delicious Chicken Wings</h1>
                <p>Lorem Ipsum Dollar</p>
                <div className='items'>
                    <div className='timer'> <i class="fa-solid fa-stopwatch-20 timer-icon">30 mins</i> </div>
                   <div className='timer'> <i class="fa-solid fa-utensils"> chicken</i> </div>
                </div>
                <h3>Pranav Gundam</h3>
                <p>15th March 2025</p>
            </div>
            <div>
                <img src={`${process.env.PUBLIC_URL}/images/chicken.png`} alt="chicken" className='chicken-img'/>
            </div>
            
        </div>

        <div className='bottom'>
            <h1 className='head'>Categories</h1>
            <h1 className='head'>View all Categories</h1>
            
        </div>
        
    </div>
    
  )
}

export default Home