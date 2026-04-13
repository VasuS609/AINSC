import "dotenv/config"; //load .env into process.env -> env.vars should exist before anything
import { createApp } from './app.js';
const port = Number(process.env.PORT ?? 3000);
const app = createApp();
app.listen(port, () => {
    console.log(`API running on port: ${port}`);
});
//# sourceMappingURL=index.js.map