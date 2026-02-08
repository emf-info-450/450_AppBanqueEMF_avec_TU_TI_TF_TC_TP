import expressLoader from './express.js';
import mysqlLoader from './mysqldb.js';

export default async (app) => {
    console.log();
    console.log('=================================================================');
    console.log("Application '450_AppBanque_avec_TU_TI_TF_TC_TP'...");
    console.log('=================================================================');
    console.log("Début du chargement des 'loaders'...");
    await expressLoader(app);
    await mysqlLoader();
    console.log("Chargement des 'loaders' terminé !");
};
