
import React from 'react';
import './Confirmation.css';
import { LogOut, X } from 'lucide-react';

const Confirmation = ({ onCancel, onConfirm }) => {
    return (
        <div className="confirmation-overlay">
            <div className="confirmation-box">

                <button className="confirmation-close" onClick={onCancel}>
                    <X size={20} />
                </button>

                <div className="confirmation-icon">
                    <LogOut size={28} />
                </div>

                <h2>Logout Confirmation</h2>

                <p>
                    Are you sure you want to log out
                    from your ShopYou account?
                </p>

                <div className="confirmation-buttons">
                    <button
                        className="cancel-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        className="logout-button"
                        onClick={onConfirm}
                    >
                        Logout
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Confirmation;
