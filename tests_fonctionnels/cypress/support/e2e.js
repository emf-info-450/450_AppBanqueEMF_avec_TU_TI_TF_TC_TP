afterEach(function () {

    //
    // Pour avoir un screenshot de chaque étape, qu'elle ait réussi ou non
    //
    if (this.currentTest?.state !== 'failed') {
        const name = this.currentTest?.fullTitle?.() || 'test';
        cy.screenshot(name, { capture: 'viewport' });
    }
});