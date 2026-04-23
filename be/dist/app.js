import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import routes from './routes/index.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/error.js';
import { env } from './config/env.js';
export function createApp() {
    const app = express();
    app.use(cors({
        origin: env.frontendOrigins,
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