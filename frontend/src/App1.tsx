import './App.css'
import { useState, useEffect } from 'react'

// Match this to your FastAPI response structure
interface BackendData {
  status: string;
  data: string;
}

function App() {
  const [info, setInfo] = useState<BackendData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/test');
        const data: BackendData = await response.json();
        setInfo(data);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
   <div style={{ padding: '20px' }}>
      <h1>TypeScript + FastAPI</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <p>Status: {info?.status} <br /> Message: {info?.data}</p>
      )}
    </div>
  )
}

export default App
