import express from 'express';
import cors from 'cors';
import compression from 'compression';
import { CONFIG_API_BASE_URL, CONFIG_PUBLIC_HTML_LOCATION } from './../config/index.js';
import routes from './../api/routes/index.js';
import bodyParser from 'body-parser';

export default async (app) => {
    console.log('[express]');
    console.log('   Loading...');

    process.on('uncaughtException', async (error) => {
        console.log(error);
    });

    process.on('unhandledRejection', async (ex) => {
        console.log(ex);
    });

    // Configurer le comportement de notre application
    app.enable('trust proxy');
    app.use(cors());
    app.use(bodyParser.urlencoded({ extended: false }));
    app.use(bodyParser.json());

    // Et de notre site web
    app.use(compression());
    console.log(`   => Ready to serve static files from [${CONFIG_PUBLIC_HTML_LOCATION}]...`);
    app.use(express.static(CONFIG_PUBLIC_HTML_LOCATION));

    // De nos API
    app.use(CONFIG_API_BASE_URL, routes);
    app.disable('x-powered-by');
    app.disable('etag');

    app.use((req, res, next) => {
        res.header('Access-Control-Allow-Origin', '*');
        res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
        // res.header('Content-Security-Policy-Report-Only', 'default-src: https:');    // Activer en mode PRODUCTION
        if (req.method === 'OPTIONS') {
            res.header('Access-Control-Allow-Methods', 'PUT POST PATCH DELETE GET');
            return res.status(200).json({});
        }
        next();
    });

    console.log('   => Successfully loaded and configured express !');
};
