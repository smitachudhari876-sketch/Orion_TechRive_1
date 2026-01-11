import React from 'react';

const Button = ({ children, onClick, type = "button", variant = "primary", className = "", disabled = false }) => {
    const variants = {
        primary: "bg-gradient-to-br from-[#2E5AAC] to-[#4A90E2] text-white shadow-lg shadow-[#2E5AAC20] hover:shadow-[#2E5AAC40]",
        secondary: "bg-white text-[#2E5AAC] border border-[#2E5AAC15] shadow-sm hover:bg-slate-50",
        danger: "bg-red-500 text-white shadow-lg shadow-red-100 hover:bg-red-600",
        ghost: "bg-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-800",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
                px-7 py-3.5 rounded-2xl font-bold text-sm tracking-wide
                transition-all duration-300 active:scale-95 disabled:opacity-50 
                disabled:cursor-not-allowed flex items-center justify-center gap-2.5
                hover:-translate-y-0.5
                ${variants[variant]}
                ${className}
            `}
        >
            {children}
        </button>
    );
};

export default Button;
