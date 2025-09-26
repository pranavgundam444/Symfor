import React from 'react'


import './Navbar.css'

const Navbar = () => {
  return (
    
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid nav-container">
    <div className='heading'>
        <a class="navbar-brand" href="#">Foodieland</a>
    </div>
    
    <div class="collapse navbar-collapse" id="navbarNav" >
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Recipes</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Blog</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Contact</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">About Us</a>
        </li>
        <div className='lists'>
           <i class="fa-brands fa-facebook icon"></i>
           <i class="fa-brands fa-twitter icon"></i>
           <i class="fa-brands fa-square-instagram"></i>
        </div>
      </ul>
    </div>
    </div>
</nav>
  )
}

export default Navbar