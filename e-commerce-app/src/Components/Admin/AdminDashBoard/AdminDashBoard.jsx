import React, { useState } from 'react'
import './AdminDashBoard.css'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import Logo from '../../../assets/ShopYouLogo.png'
import adminMenu from '../../../data/adminMenu.js'

const AdminDashBoard = () => {

    const [collapsed,setCollapsed]=useState(false);

    const [expandedSections, setExpandedSections] = useState({
        0: true,
        1: true,
        2: true
    });

    const toggleSection = (index) => {
        setExpandedSections(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <div className={`admin-dashboard ${collapsed? 'collapsed':''}`}>
            <div className='left'>
                <div className="menu">
                    <img src={Logo} alt="Logo" />

                    <div className="menu-content">
                        {adminMenu.map((section,index)=>(
                            <div className="menu-section" key={index}>
                                <div className="menu-title" onClick={()=>{toggleSection(index)}}>
                                    <h5>{section.title}</h5>
                                    {!expandedSections[index]?<ChevronDown/>
                                    :<ChevronUp/>}
                                </div>
                                    
                                {section.items.map((item,itemIndex)=>{
                                    const Icon = item.icon;

                                    return (
                                        <div className="">
                                            {expandedSections[index]?<div className="menu-item" key={itemIndex}>
                                            <Icon size={15}/>
                                            <span>{item.name}</span>
                                        </div>:<></>}
                                        </div>
                                    )
                                })}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="collapse-btn" onClick={()=>{setCollapsed(!collapsed)}}>
                    {collapsed?<ChevronLeft/>:<ChevronRight/>}
                </div>
            </div>

            <div className="right">

            </div>
        </div>
    )
}

export default AdminDashBoard