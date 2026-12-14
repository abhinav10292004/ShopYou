import React from 'react'
import './Footer.css'

import { ArrowRight, Heart } from 'lucide-react';
import { FaEnvelope, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer>
        <div className="footer">
            <div className="cont-1">
                <h1>Shop<span>You.</span></h1>
                <p>Discover your style. Express youself. Shop your favourites with ShopYou.</p>
                <div className='icons'>
                    <FaInstagram className='insta'/>
                    <FaFacebook />
                    <FaTwitter />
                    <FaYoutube />
                </div>
            </div>
            <div className="cont-2">
                <h4>Shop</h4>
                <p>All Product</p>
                <p>Categories</p>
                <p>New Arrivals</p>
                <p>Special Offers</p>
            </div>
            <div className="cont-3">
                <h4>Company</h4>
                <p>About Us</p>
                <p>Contact</p>
                <p>Careers</p>
                <p>Our Blog</p>
            </div>
            <div className="cont-4">
                <h4>Customer Care</h4>
                <p>Help Center</p>
                <p>Shopping Information</p>
                <p>Returns & Refunds</p>
                <p>FAQs</p>
            </div>
            <div className="cont-5">
                <h4>Stay in the Loop</h4>
                <p>Get updates on new arrivals and exclusive offers</p>
                <div className='form'>
                    <div className="form-icon"><FaEnvelope/></div>
                    <input type="email" placeholder='Your Email Address' />
                    <div className='button'><ArrowRight size={16}/></div>
                </div>
            </div>
        </div>
        <hr />
        <div className='copy-rights'>
            <p style={{flex:3}}>&copy; 2026 ShopYou. All rights reserved.</p>
            <p style={{flex:1}}>Privacy Policy</p>
            <p style={{flex:1}}>Terms & Conditions</p>
            <p style={{flex:3,textAlign:'right'}}>Made With &hearts; for your style</p>
        </div>
    </footer>
  )
}

export default Footer
