
import React, { useState, useEffect } from 'react';

const Crosshair: React.FC = () => {
    const [position, setPosition] = useState({ x: -100, y: -100 });

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', updateMousePosition);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
        };
    }, []);

    return (
        <div 
            className="fixed top-0 left-0 pointer-events-none z-50 transition-transform duration-75" 
            style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
        >
            <div className="relative w-24 h-24">
                {/* Crosshair lines */}
                <div className="absolute top-1/2 left-0 w-1/4 h-px bg-cyan-300 -translate-y-1/2"></div>
                <div className="absolute top-1/2 right-0 w-1/4 h-px bg-cyan-300 -translate-y-1/2"></div>
                <div className="absolute left-1/2 top-0 h-1/4 w-px bg-cyan-300 -translate-x-1/2"></div>
                <div className="absolute left-1/2 bottom-0 h-1/4 w-px bg-cyan-300 -translate-x-1/2"></div>

                {/* Center dot */}
                <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
            </div>
        </div>
    );
};

export default Crosshair;
