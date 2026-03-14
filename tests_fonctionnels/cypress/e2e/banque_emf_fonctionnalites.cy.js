describe('Tests end to end (fonctionnels) de l\'application BanqueEMF', () => {

    beforeEach(() => {
        // Avant toute chose, charge la page comme un "refresh" à chaque fois...
        cy.visit('http://localhost:3000/');
    })

    //
    // Première batterie de tests, suite au chargement de la page
    // Vérifier qu'il y a bien les pièces principales du puzzle de la page...
    //
    it('UI-01 : Vérification du contenu initial de la page', () => {

        // Vérifie la présence du logo EMF et sa structure...
        cy.log('🟦 Vérifie la présence du logo EMF et sa structure...');
        cy.get('#idLogoBanqueEMF')
            .should('exist')
            .and('have.attr', 'alt')
            .should('match', /logo de la banque/i);

        // Vérifie la présence et structure de la table des clients de la banque (1 seule ligne!)...
        cy.log('🟦 Vérifie la présence et structure de la table des clients de la banque (1 seule ligne!)...');
        cy.get('#idTableComptes').should('exist').and('be.visible').within(() => {
            cy.get('thead').should('exist').and('be.visible');
            cy.get('tbody').should('exist').and('be.visible');
            cy.get('tbody tr').should('have.length', 6);    // Modification car les données sont préchargées désormais !
        });

        // Vérifie la présence du bouton "Refresh"...
        cy.log('🟦 Vérifie la présence du bouton "Refresh"...');
        cy.get('#idBtnActionRefreshComptes')
            .should('exist')
            .and('be.visible')
            .and('have.text', 'Refresh');
    })

    //
    // Test du chargement des comptes clients avec le bouton "Refresh"
    //
    it('UI-02 : Test du chargement des comptes clients avec le bouton "Refresh"', () => {

        // Presser le bouton refresh et attendre le chargement des comptes clients...
        cy.log('🟦 Presser le bouton refresh et attendre le chargement des comptes clients...');
        cy.get('#idBtnActionRefreshComptes').click();

        // Vérifie que la table des clients de la banque contienne bien >1 lignes !!!...
        cy.log('🟦 Vérifie que la table des clients de la banque contienne bien >1 lignes !!!...');
        cy.get('#idTableComptes').should('exist').and('be.visible').within(() => {
            cy.get('thead').should('exist').and('be.visible');
            cy.get('tbody').should('exist').and('be.visible');
            cy.get('tbody tr').its('length').should('be.gt', 1);
        });
    })

    //
    // Test de creation d'un nouveau compte client
    //
    it('UI-03 :Test de creation d\'un nouveau compte client', () => {

        // Saisir le texte de notre nouveau client
        cy.log('🟦 Saisir le texte de notre nouveau client...')
        const uniqueSuffix8 = Math.random().toString(36).substring(2, 10);
        const nomDuClient = `TestNom-${uniqueSuffix8}`;
        const prenomDuClient = `TestPrenom-${uniqueSuffix8}`;
        const expectedSelectOptionItemText = prenomDuClient + ' ' + nomDuClient.toUpperCase();
        cy.get('#idInputNomClient').type(nomDuClient);
        cy.get('#idInputPrenomClient').type(prenomDuClient);

        // Presser le bouton "Créer client"
        cy.log('🟦 Presser le bouton "Créer client"')
        cy.get('#idButtonCreerClient').click();

        // Presser ensuite le bouton "Rafraîchir la liste des clients"
        cy.log('🟦 Presser ensuite le bouton "Rafraîchir la liste des clients"')
        cy.get('#idButtonRefreshListeClients').click();

        // Vérifier la présence de ce nouveau client dans la liste des clients de la combo-box...
        cy.log('🟦 Vérifier la présence de ce nouveau client dans la liste des clients de la combo-box...')
        cy.get('#idListeClients')
            .contains('option', new RegExp(expectedSelectOptionItemText, 'i')) // i = insensible à la casse
            .should('exist');
    })
})
