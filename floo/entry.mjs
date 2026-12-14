// Floo's entry for the hosted board. `npm run build` makes dist/hosted.js, and this file
// hands every request to its handler, serving the web app from dist/web as well, since
// Floo serves the app from the one entry rather than as separate static files.
// Floo runs a Web `fetch` handler, which is the shape hostedHandler already returns.
import { hostedHandler } from '../dist/hosted.js';

export default { fetch: hostedHandler(process.env, { web: './dist/web' }) };
