
import React from 'react';

const Notepad: React.FC = () => {
  return (
    <textarea
      className="w-full h-full p-2 resize-none border-none focus:outline-none font-mono text-sm bg-transparent"
      placeholder="Start typing..."
    />
  );
};

export default Notepad;
