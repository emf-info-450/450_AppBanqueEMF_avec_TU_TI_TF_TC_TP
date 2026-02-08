-- Init DB (idempotent) - db_banque_emf_tests
SET
    SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";

SET
    time_zone = "+00:00";

SET
    NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS db_banque_emf_tests DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

USE db_banque_emf_tests;

-- Optionnel: évite les soucis d'ordre lors des inserts init
SET
    FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS t_clients (
    pk_client INT NOT NULL AUTO_INCREMENT,
    nom VARCHAR(64) NOT NULL,
    prenom VARCHAR(64) NOT NULL,
    PRIMARY KEY (pk_client),
    UNIQUE KEY NomPlusPrenomUniques (nom, prenom)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS t_comptes (
    pk_compte INT NOT NULL AUTO_INCREMENT,
    fk_client INT NOT NULL,
    iban VARCHAR(32) NOT NULL,
    solde DECIMAL(14, 2) NOT NULL,
    est_ferme TINYINT(1) NOT NULL DEFAULT 0,
    PRIMARY KEY (pk_compte),
    UNIQUE KEY i_iban (iban),
    KEY fk_client_idx (fk_client),
    CONSTRAINT fk_client FOREIGN KEY (fk_client) REFERENCES t_clients(pk_client) ON UPDATE RESTRICT ON DELETE RESTRICT
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS t_mouvements (
    pk_mouvement INT NOT NULL AUTO_INCREMENT,
    fk_compte_source INT NULL,
    fk_compte_destination INT NULL,
    `quand` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    montant DECIMAL(14, 2) NOT NULL,
    quoi VARCHAR(32) NOT NULL,
    PRIMARY KEY (pk_mouvement),
    KEY fk_compte_source_idx (fk_compte_source),
    KEY fk_compte_destination_idx (fk_compte_destination),
    CONSTRAINT fk_compte_source FOREIGN KEY (fk_compte_source) REFERENCES t_comptes(pk_compte) ON UPDATE RESTRICT ON DELETE
    SET
        NULL,
        CONSTRAINT fk_compte_destination FOREIGN KEY (fk_compte_destination) REFERENCES t_comptes(pk_compte) ON UPDATE RESTRICT ON DELETE
    SET
        NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

SET
    FOREIGN_KEY_CHECKS = 1;

-- =========================
-- Données d'exemple (idempotent)
-- =========================
-- Clients: clé unique (nom, prenom) => on upsert sur pk_client + on maintient les champs
INSERT INTO
    t_clients (pk_client, nom, prenom)
VALUES
    (3, 'Célère', 'Jack'),
    (1, 'Friedli', 'Paul'),
    (2, 'Terrieur', 'Alex'),
    (4, 'Wick', 'John') ON DUPLICATE KEY
UPDATE
    nom =
VALUES
    (nom),
    prenom =
VALUES
    (prenom);

-- Comptes: clé unique iban => upsert
INSERT INTO
    t_comptes (pk_compte, fk_client, iban, solde, est_ferme)
VALUES
    (1, 1, 'CH00_1000_1', 999999.00, 0),
    (2, 1, 'CH00_1000_2', 1000.00, 0),
    (3, 2, 'CH00_2000_1', -666.00, 0),
    (4, 3, 'CH00_3000_1', 500.00, 0),
    (5, 4, 'CH00_4000_1', 99.95, 0),
    (6, 4, 'CH00_4000_2', 23500.00, 0) ON DUPLICATE KEY
UPDATE
    fk_client =
VALUES
    (fk_client),
    solde =
VALUES
    (solde),
    est_ferme =
VALUES
    (est_ferme);

-- Mouvements: PK (pk_mouvement) => upsert
INSERT INTO
    t_mouvements (
        pk_mouvement,
        fk_compte_source,
        fk_compte_destination,
        `quand`,
        montant,
        quoi
    )
VALUES
    (
        1,
        NULL,
        2,
        '2025-06-19 11:30:00',
        0.00,
        'Ouverture du compte'
    ),
    (
        2,
        NULL,
        2,
        '2025-06-19 11:35:00',
        1600.00,
        'Versement en liquide'
    ),
    (
        3,
        NULL,
        1,
        '2025-06-19 09:00:00',
        0.00,
        'Ouverture du compte'
    ),
    (
        4,
        NULL,
        1,
        '2025-06-19 13:30:00',
        999999.00,
        'Versement en liquide'
    ),
    (
        5,
        2,
        4,
        '2025-06-19 12:00:00',
        500.00,
        'Virement'
    ),
    (
        6,
        NULL,
        4,
        '2025-06-18 11:30:00',
        0.00,
        'Ouverture du compte'
    ),
    (
        7,
        2,
        NULL,
        '2025-06-19 12:10:00',
        100.00,
        'Retrait en liquide'
    ),
    (
        8,
        NULL,
        3,
        '2025-06-18 11:30:00',
        0.00,
        'Ouverture du compte'
    ),
    (
        9,
        3,
        NULL,
        '2025-06-19 08:00:00',
        200.00,
        'Retrait en liquide'
    ),
    (
        10,
        3,
        NULL,
        '2025-06-19 09:00:00',
        200.00,
        'Retrait en liquide'
    ),
    (
        12,
        3,
        NULL,
        '2025-06-19 12:00:00',
        100.00,
        'Retrait en liquide'
    ),
    (
        13,
        3,
        NULL,
        '2025-06-19 13:00:00',
        100.00,
        'Retrait en liquide'
    ),
    (
        14,
        3,
        NULL,
        '2025-06-19 14:00:00',
        66.00,
        'Retrait en liquide'
    ),
    (
        15,
        NULL,
        5,
        '2025-06-12 08:00:00',
        0.00,
        'Ouverture du compte'
    ),
    (
        16,
        NULL,
        6,
        '2025-06-12 08:30:00',
        0.00,
        'Ouverture du compte'
    ),
    (
        17,
        NULL,
        5,
        '2025-06-18 09:45:00',
        3599.95,
        'Versement en liquide'
    ),
    (
        18,
        NULL,
        6,
        '2025-06-18 09:50:00',
        20000.00,
        'Versement en liquide'
    ),
    (
        19,
        5,
        6,
        '2025-06-19 12:00:00',
        3500.00,
        'Virement'
    ) ON DUPLICATE KEY
UPDATE
    fk_compte_source =
VALUES
    (fk_compte_source),
    fk_compte_destination =
VALUES
    (fk_compte_destination),
    `quand` =
VALUES
    (`quand`),
    montant =
VALUES
    (montant),
    quoi =
VALUES
    (quoi);

/* -------------------------------------------------------------------------------------------------- */
/* ATTENTION AUX FORMATTEURS QUI CASSENT CETTE NOTATION EN METTANT UN ESPACE AVANT OU APRES LE @ !!!! */
/* -------------------------------------------------------------------------------------------------- */
CREATE USER IF NOT EXISTS 'emf'@'%' IDENTIFIED BY 'emf123';
GRANT ALL PRIVILEGES ON db_banque_emf_tests.* TO 'emf'@'%';
FLUSH PRIVILEGES;
