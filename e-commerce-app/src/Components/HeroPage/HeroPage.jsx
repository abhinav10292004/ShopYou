import React, { useEffect, useState } from 'react'
import './HeroPage.css'
import ShopYouLogo from '../../assets/ShopYouLogo.png'
import categories from '../../data/categories.js'
import reviews from '../../data/reviews.js'

import About1 from '../../assets/about1.png'
import About2 from '../../assets/about2.png'
import About3 from '../../assets/about3.png'

import { ShoppingCart, User, Search, Heart, ArrowRight, Compass, BadgeCheck, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { toast } from 'sonner'


const HeroPage = ({ isLogIn }) => {
    const navigate = useNavigate();

    const totalReviews = reviews.length;

    const averageRating = totalReviews
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
    : 0;

    const [categories,setCategories]=useState([]);

    useEffect(()=>{
        const getCategories=async()=>{  
            try {
                const token=localStorage.getItem('token');
                const response=await axios.get(
                    "http://127.0.0.1:8000/api/categories/",
                    {
                        headers:{
                            Authorization:`Token ${token}`
                        }
                    }
                );
                console.log("Categories",response);
                setCategories(response.data);
                
            } catch (error) {
                console.error(error);
                toast.error("categories feching failed")
            }
        };
        getCategories();
    },[])

    return (
        <div>
            <section className='hero-content' id="home">
                <div>
                    <h2>Find Your Style, Shop Your Way.</h2>
                    <p>Discover products you'll love at prices you'll enjoy. Start exploring and find your perfect match</p>
                    <div className="hero-buttons">
                        {isLogIn?
                            <a href='#review' className="btn">Review/Rate Us <Star size={18} /></a>
                            :<a onClick={() => navigate('/login', { replace: true })} className="btn">Get Started <ArrowRight size={20} /></a>
                        }
                        <a href="#dress" className="btn-explore">Explore Dresses <Compass size={20} /></a>
                    </div>
                    <div className='stats-container'>
                        <div className='stats'>
                            <h2>120</h2>
                            <p>Branches in the world</p>
                        </div>
                        <hr className='hero-hr' />
                        <div className='stats'>
                            <h2>76K</h2>
                            <p>Happy Customers</p>
                        </div>
                        <hr className='hero-hr' />
                        <div className='stats'>
                            <h2>12+</h2>
                            <p>Years of Experience</p>
                        </div>
                    </div>
                </div>
                <div className='water-mark-cover'></div>
            </section>
            <section id="dress">
                <div className='category-heading'>
                    <p className='aa'>EXPLORE YOUR STYLE</p>
                    <h2>Find Your Style, Your Way.</h2>
                    <p>From everyday essentials to statement looks, discover collections that match your mood, your moments, and your personality.</p>
                </div>
                <div className="categories">
                    {categories.map((category) => (
                        <div className="category-card" key={category.id}>
                            <img className='category-image' src="/categories/Register.png" alt={category.name} />

                            <h3>{category.name}</h3>
                            <p className='description'>{category.description}</p>
                            <p className="buyers">
                                {(category.buyers / 1000).toFixed(1)}K <User size={11} />
                            </p>
                        </div>
                    ))}
                </div>
            </section>
            <section id='about'>
                <div className='about-container'>
                    <div className="about-image-1">
                        <div className='about-image-1-flex' >
                            <img src={About1} alt="About-1" />
                        </div>
                        <div className='about-image-1-content'>
                            <h1>Discover a world of possibilities</h1>
                            <p>ShopYou brings together style, quality, and convenience to make every shopping experience meaningful.</p>
                        </div>
                    </div>
                    <div className='quote'>
                        <h2>ShopYou</h2>
                        <p>" Our vision is to make shopping more than just a transaction — to create an experience where discovering something you love feels effortless, exciting, and personal. "</p>
                    </div>
                    <div className='about-image-2'>
                        <div className="about-left">
                            <img src={About2} alt="About-2" />
                        </div>
                        <div className="about-right">
                            <div className="about-right-content">
                                <h1>Who We Are ?</h1>
                                <p>
                                   ShopYou is a modern online shopping destination built around the idea that great shopping should be simple, inspiring, and accessible to everyone. We bring together a diverse collection of products across different categories, helping customers discover items that complement their lifestyle, preferences, and everyday needs. <br /><br />
                                    We believe that online shopping is not just about finding products, but about creating an enjoyable journey from discovery to delivery. Our platform is designed with simplicity, convenience, and a customer-first approach, making it easier to explore collections, compare choices, and find the right products in one place.At ShopYou, we are passionate about combining thoughtful design with a seamless digital experience. Every part of our platform reflects our commitment to making shopping more comfortable, reliable, and enjoyable.</p>
                            </div>
                            <img src={About3} alt="About-3" />
                        </div>
                    </div>
                </div>
            </section>
            <section id='review'>
                <div className='review-create'>
                    {/* <div className="rating-summary">
                        <h2>{averageRating.toFixed(1)}</h2>
                        <p>★ ★ ★ ★ ★</p>
                        <span>Based on {totalReviews} reviews</span>
                    </div> */}
                </div>
                <center><h2>Customer FeedBacks</h2></center>
                <div className="review-display">
                    {reviews.map((review)=>(
                        <div className="review-card" key={review.id}>
                            <div className='review-header'>
                                <img src={review.avatar} alt="Avatar" />
                                <div className='review-name'>
                                    <p>{review.name}</p>
                                    <div className='review-date'>
                                        <p>{review.date}.  &nbsp;</p><div className='verified' style={{color:'green'}}><BadgeCheck size={16} color='#16A34A' fill='#16A34A' stroke='white'/> Verified</div>
                                    </div>
                                </div>
                            </div>
                            <p className='description'>{review.review}</p>
                            <svg width="0" height="0">
                                <defs>
                                <linearGradient id="half">
                                    <stop offset="50%" stopColor="#FBBF24" />
                                    <stop offset="50%" stopColor="transparent" />
                                </linearGradient>
                                </defs>
                            </svg>
                            <div className="stars">
                                {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                key={star}
                                size={18}
                                fill={
                                    review.rating >= star
                                    ? "#FBBF24"
                                    : review.rating >= star - 0.5
                                    ? "url(#half)"
                                    : "none"
                                }
                                color="#fff"
                                className='star-icon'
                                />
                            ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <section id='contact'>

            </section>
        </div>
    )
}

export default HeroPage