import React from 'react'
import { Link } from 'react-router-dom'
import './HeroPage.css'
import ShopYouLogo from '../../assets/ShopYouLogo.png'
import categories from '../../data/categories.js'

import { ShoppingCart, User, Search, Menu, Heart, ArrowRight, Compass } from 'lucide-react';

const HeroPage = () => {
    return (
        <div>
            <div className='hero-content' id="home">
                <nav>
                    <div className="logo"><img src={ShopYouLogo} alt="ShopYou Logo" /></div>
                    <div className="nav-links">
                        <a href="#home">Home</a>
                        <a href="#dress">Dresses</a>
                        <a href="#orders">Orders</a>
                        <a href="#about">About</a>
                        <a href="#contact">Contact</a>
                    </div>
                    <div className="icons">
                        <ShoppingCart size={20} />
                        <User size={20} />
                        <Search size={20} />
                        <Heart size={20} />
                    </div>
                </nav>
                <div>
                    <h2>Find Your Style, Shop Your Way.</h2>
                    <p>Discover products you'll love at prices you'll enjoy. Start exploring and find your perfect match</p>
                    <div className="hero-buttons">
                        <Link to="/login" className="btn">Get Started <ArrowRight size={20} /></Link>
                        <a href="#dress" className="btn-explore">Explore Dresses <Compass size={20} /></a>
                    </div>
                    <div className='stats-container'>
                        <div className='stats'>
                            <h2>120</h2>
                            <p>Branches in the world</p>
                        </div>
                        <hr />
                        <div className='stats'>
                            <h2>76K</h2>
                            <p>Happy Customers</p>
                        </div>
                        <hr />
                        <div className='stats'>
                            <h2>12+</h2>
                            <p>Years of Experience</p>
                        </div>
                    </div>
                </div>
                <div className='water-mark-cover'></div>
            </div>
            <div id="dress">
                <h2>Categories</h2>
                <div className="categories">
                    {categories.map((category) => (
                        <div className="category-card" key={category.id}>
                            <img className='category-image' src={category.image} alt={category.name} />

                            <h3>{category.name}</h3>
                            <p className='description'>{category.description}</p>
                            <p className="buyers">
                            {(category.buyers / 1000).toFixed(1)}K <User size={11} />
                            </p>
                        </div>
                    ))}
                    </div>
            </div>
        </div>
    )
}

export default HeroPage