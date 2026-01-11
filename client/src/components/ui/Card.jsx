import React from 'react';

const Card = ({ children, className = "", onClick, style }) => {
    return (
        <div
            onClick={onClick}
            style={style}
            className={`
                bg-white rounded-[2.5rem] border border-slate-100/50
                shadow-[0_20px_50px_rgba(46,90,172,0.05)]
                transition-all duration-500 ease-out overflow-hidden
                ${onClick ? 'cursor-pointer hover:shadow-[0_40px_80px_rgba(46,90,172,0.1)] hover:-translate-y-1.5' : ''}
                ${className}
            `}
        >
            {children}
        </div>
    );
};

export default Card;
