const cheerio = require("cheerio");
const axios = require("axios");
const router = require("express").Router();

const getBaseUrl = (url) => {
    try {
        const urlObj = new URL(url);
        return `${urlObj.protocol}//${urlObj.host}`;
    } catch (error) {
        return url;
    }
};

const scrapeBook = async (bookUrl, baseUrl) => {
    try {
        const response = await axios.get(bookUrl);
        const $ = cheerio.load(response.data);

        const title = $('h1').text();
        const price = $('.product_main .price_color').text();
        const availability = $('.product_main .availability').text().replace(/\s+/g, ' ').trim();
        const category = $('.breadcrumb li:nth-child(3) a').text();
        const imageUrl = $('.item.active img').attr('src');

        return {
            title,
            price,
            availability,
            category,
            imageUrl: imageUrl ? `${baseUrl}/${imageUrl.replace('../../', '')}` : null,
            url: bookUrl
        };
    } catch (error) {
        console.error(`Error scraping book ${bookUrl}:`, error);
        return null;
    }
};

const scrapeBookList = async (pageUrl, baseUrl) => {
    try {
        const response = await axios.get(pageUrl);
        const $ = cheerio.load(response.data);

        const books = [];
        $('.product_pod').each((i, element) => {
            const bookUrl = $(element).find('h3 a').attr('href');
            const fullUrl = bookUrl.startsWith('catalogue/')
                ? `${baseUrl}/${bookUrl}`
                : `${baseUrl}/catalogue/${bookUrl}`;
            books.push(fullUrl);
        });

        return books;
    } catch (error) {
        console.error('Error scraping book list:', error);
        return [];
    }
};

router.get("/scrape", async (req, res) => {
    try {
        const { page = 1, url = 'https://books.toscrape.com' } = req.query;
        const baseUrl = getBaseUrl(url);
        const pageUrl = page === 1 ? url : `${baseUrl}/catalogue/page-${page}.html`;

        // Get list of book URLs from the page
        const bookUrls = await scrapeBookList(pageUrl, baseUrl);

        // Scrape details for each book
        const books = await Promise.all(
            bookUrls.map(url => scrapeBook(url, baseUrl))
        );

        // Filter out any null results from failed scrapes
        const validBooks = books.filter(book => book !== null);

        res.json({
            page: parseInt(page),
            baseUrl,
            books: validBooks,
            total: validBooks.length
        });
    } catch (error) {
        console.error('Error in scrape route:', error);
        res.status(500).json({ error: 'Failed to scrape books' });
    }
});

// Export the router
module.exports = router;