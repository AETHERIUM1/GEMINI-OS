
import React from 'react';

const GoogleDocs: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-white">
      <iframe
        src="https://docs.google.com/"
        title="Google Docs"
        className="w-full h-full border-none"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
    </div>
  );
};

export default GoogleDocs;
