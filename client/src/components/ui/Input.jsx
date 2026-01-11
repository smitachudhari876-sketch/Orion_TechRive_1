import React from 'react';

const Input = ({ label, type = "text", placeholder, value, onChange, required = false, className = "" }) => {
    return (
        <div className="flex flex-col gap-2.5 w-full group">
            {label && (
                <label className="text-[11px] font-black text-slate-600 ml-1 tracking-widest uppercase mb-1 group-focus-within:text-[#2E5AAC] transition-colors">
                    {label} {required && <span className="text-red-500 font-bold">*</span>}
                </label>
            )}
            <div className="relative">
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    required={required}
                    className={`
                        w-full px-7 py-4.5 bg-slate-50 border-2 border-transparent rounded-2xl
                        text-slate-900 placeholder:text-slate-500 font-bold text-sm
                        transition-all duration-300 outline-none
                        focus:bg-white focus:border-[#2E5AAC] 
                        focus:shadow-[0_0_25px_rgba(46,90,172,0.08)]
                        ${className}
                    `}
                />
            </div>
        </div>
    );
};

export default Input;
