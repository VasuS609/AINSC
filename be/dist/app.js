import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import routes from './routes/index.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/error.js';
export function createApp() {
    const app = express();
    const allowedOrigin = process.env.DOMAIN ?? 'http://localhost:5173';
    app.use(cors({
        origin: allowedOrigin,
        credentials: true,
    }));
    app.use(express.json());
    app.use(cookieParser());
    app.use('/api', routes);
    app.use(notFound);
    app.use(errorHandler);
    return app;
}
//# sourceMappingURL=app.js.map