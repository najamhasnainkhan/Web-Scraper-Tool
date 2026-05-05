import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [selector, setSelector] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const scrape = async () => {
    setLoading(true);
    const res = await fetch('/api/scrape', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, selector })
    });

    const result = await res.json();
    setData(result.data || []);
    setLoading(false);
  };

  const downloadCSV = () => {
    const csv = data.join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'scraped_data.csv';
    link.click();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Advanced Web Scraper</h1>

      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter CSS selector"
        value={selector}
        onChange={(e) => setSelector(e.target.value)}
      />

      <br /><br />

      <button onClick={scrape} disabled={loading}>
        {loading ? 'Scraping...' : 'Scrape'}
      </button>

      <button onClick={downloadCSV} disabled={!data.length}>
        Download CSV
      </button>

      <ul>
        {data.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
