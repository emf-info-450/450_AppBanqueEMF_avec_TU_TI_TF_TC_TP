import express from 'express';
import loader from './server/loaders/index.js';

const app = express();

await loader(app);

export default app;
