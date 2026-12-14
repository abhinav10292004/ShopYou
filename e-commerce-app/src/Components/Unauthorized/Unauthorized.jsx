
import React from 'react'
import './Unauthorized.css'
import { ShieldAlert, ArrowLeft, House, LockKeyhole } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Unauthorized = () => {
    const navigate = useNavigate()

    return (
        <div className="unauthorized-page">

            <div className="unauthorized-top">
                <div className="unauthorized-brand">
                    <LockKeyhole size={24} />
                    <span>ShopYou</span>
                </div>

                <span className="security-label">
                    <span className="security-dot"></span>
                    SECURE AREA
                </span>
            </div>

            <main className="unauthorized-main">

                <div className="unauthorized-visual">
                    <div className="visual-glow"></div>
                    <div className="visual-circle circle-one"></div>
                    <div className="visual-circle circle-two"></div>

                    <div className="visual-shield">
                        <ShieldAlert size={100} strokeWidth={1.2} />
                    </div>

                    <span className="visual-number">403</span>
                </div>

                <div className="unauthorized-content">
                    <span className="error-tag">ERROR 403</span>

                    <h1>
                        Access <span>Denied.</span>
                    </h1>

                    <p>
                        Looks like you've reached a restricted area.
                        You don't have the required permissions to
                        view this page.
                    </p>

                    <div className="unauthorized-actions">
                        <button
                            className="home-action"
                            onClick={() => navigate('/')}
                        >
                            <House size={18} />
                            Back to Home
                        </button>

                        <button
                            className="back-action"
                            onClick={() => navigate(-1)}
                        >
                            <ArrowLeft size={18} />
                            Go Back
                        </button>
                    </div>

                    <div className="unauthorized-help">
                        <span>Need access?</span>
                        Contact your administrator for assistance.
                    </div>
                </div>

            </main>


        </div>
    )
}

export default Unauthorized
