describe('Tests end to end (fonctionnels) de l\'application BanqueEMF', () => {

    beforeEach(() => {
        // Avant toute chose, charge la page comme un "refresh" à chaque fois...
        cy.visit('http://localhost:3000/');
    })

    //
    // Juste pour montrer qu'on peut aussi s'intéresser aux performances avec cypress
    //
    it('UI-PERF-01 : Refresh des comptes en < 800 ms (critère UI)', () => {

        // Vérifier la performance visuelle du refresh de tous les comptes clients en < 800[ms]...
        cy.log('🟦 Vérifier la performance visuelle du refresh de tous les comptes clients en < 800[ms]...');

        // Cliquer le bouton refresh et attendre la fin du chargement
        cy.window().then(win => win.performance.mark('refresh-start')); // Marque le départ juste avant le clic
        cy.get('#idBtnActionRefreshComptes').click();
        // Critère métier : ici, au moins 2 lignes rendues dans le tbody
        cy.get('#idTableComptes').should('exist').and('be.visible').within(() => {
            cy.get('thead').should('exist').and('be.visible');
            cy.get('tbody').should('exist').and('be.visible');
            cy.get('tbody tr').its('length').should('be.gt', 1);
        });

        // Mesure la durée et asserte
        cy.window().then(win => {
            win.performance.mark('refresh-end');
            win.performance.measure('refresh', 'refresh-start', 'refresh-end');
            const m = win.performance.getEntriesByName('refresh')[0];
            expect(m.duration, 'durée clic→UI prête en < 800[ms]').to.be.lessThan(800);
        });

    })
})
