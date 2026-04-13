import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import routes from './routes/index.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/error.js';
export function createApp() {
    const app = express();
    const allowedOrigin = process.env.DOMAIN ?? "http://localhost:5173";
    //connects fe origin to call this api with cookies
    app.use(cors({
        origin: allowedOrigin, //like http://localhost:5173
        credentials: true
    }));
    app.use(express.json()); //parse json req
    app.use(cookieParser()); //parse cookies from req.headers
    app.use('/api', routes); //all routes live under /api
    app.use(notFound); //run if no routes found;
    app.use(errorHandler); //catches any thrown error
    return app;
}
//# sourceMappingURL=app.js.map