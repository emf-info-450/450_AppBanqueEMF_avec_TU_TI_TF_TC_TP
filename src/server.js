import app from './app.js';
import { CONFIG_NODEJS_SERVER_PORT } from './server/config/index.js';

const shouldStartHttpServer = process.env.NODE_ENV !== 'test';

if (shouldStartHttpServer) {

    app.listen(CONFIG_NODEJS_SERVER_PORT, (err) => {
        if (!err) {
            console.log('-----------------------------------------------------------------');
            console.log(`Serveur démarré et à l'écoute sur le port N°${CONFIG_NODEJS_SERVER_PORT}`);
            console.log('=================================================================');
        } else {
            console.log(err);
            return process.exit(1);
        }
    });
}

export default app;
