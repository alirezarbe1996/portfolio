'use client'
import React from 'react';

const Header = () => {
    return (
        <header>
            <div
                className="scroll-progress"
                ref={(el) => {
                    if (!el) return;
                    const update = () => {
                        const p = window.scrollY / (document.body.scrollHeight - window.innerHeight);
                        el.style.width = `${Math.min(p * 100, 100)}%`;
                    };
                    window.addEventListener("scroll", update, { passive: true });
                }}
            />
        </header>
    );
};

export default Header;