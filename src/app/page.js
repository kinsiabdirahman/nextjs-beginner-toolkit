'use client'; // Needed to use state & events in Next.js app directory

import { useState } from 'react';

export default function Home() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <main style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Hello World from Next.js 🚀</h1>
      <p>Welcome to your beginner Next.js project!</p>

      <button
        onClick={handleClick}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Click Me
      </button>

      <p style={{ marginTop: '20px', fontSize: '18px' }}>
        Button clicked: <strong>{count}</strong> times
      </p>
    </main>
  );
}
