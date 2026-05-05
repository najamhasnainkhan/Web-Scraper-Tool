import puppeteer from 'puppeteer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url, selector } = req.body;

  if (!url || !selector) {
    return res.status(400).json({ error: 'Missing URL or selector' });
  }

  let browser;

  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
    );

    await page.goto(url, { waitUntil: 'networkidle2' });
    await page.waitForSelector(selector);

    const data = await page.$$eval(selector, els =>
      els.map(el => el.innerText.trim())
    );

    await browser.close();

    return res.status(200).json({ data });

  } catch (err) {
    if (browser) await browser.close();
    return res.status(500).json({ error: err.message });
  }
}
