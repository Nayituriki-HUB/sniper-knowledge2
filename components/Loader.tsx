
import React from 'react';

interface LoaderProps {
  text: string;
}

const Loader: React.FC<LoaderProps> = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-cyan-300 font-orbitron">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-300"></div>
      <p className="mt-4 text-xl tracking-widest">{text}</p>
    </div>
  );
};

export default Loader;
