// Sites allowed to use Slow Light's AI, voice and video functions from the browser,
// besides Slow Light's own address: g-datalabs.com/slow-light plus ALLOWED_ORIGINS.
const SITE_ORIGINS = ['https://www.g-datalabs.com', 'https://g-datalabs.com'];
module.exports = () => [process.env.ALLOWED_ORIGINS, ...SITE_ORIGINS].filter(Boolean).join(',');
