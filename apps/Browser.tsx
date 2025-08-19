
import React, { useState } from 'react';

const Browser: React.FC = () => {
  const [url, setUrl] = useState('https://www.google.com/webhp?igu=1');
  const [inputValue, setInputValue] = useState(url);

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let finalUrl = inputValue;
    if (!finalUrl.startsWith('http')) {
      finalUrl = 'https://' + finalUrl;
    }
    // A simple proxy might be needed for some sites due to X-Frame-Options
    // For this demo, we'll just try to load it directly.
    setUrl(finalUrl);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-2 border-b bg-gray-100">
        <form onSubmit={handleNavigate} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full px-3 py-1 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button type="submit" className="px-3 py-1 bg-gray-200 rounded-full text-sm hover:bg-gray-300">Go</button>
        </form>
      </div>
      <iframe
        src={url}
        title="Browser"
        className="w-full h-full border-none"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
    </div>
  );
};

export default Browser;
