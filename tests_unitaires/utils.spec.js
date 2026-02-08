import { formaterNomClient } from '../src/public/js/util/utils.js';

describe('formaterNomClient', () => {
    it('formate correctement un prenom et un nom standard', () => {
        expect(formaterNomClient('john', 'wick')).toBe('John WICK');
    });

    it('ignore les espaces inutiles et applique la casse attendue', () => {
        expect(formaterNomClient('  aLICE  ', '  duPONT ')).toBe('Alice DUPONT');
    });

    it('retourne null si le prenom ou le nom ne sont pas des string', () => {
        expect(formaterNomClient(null, 'wick')).toBeNull();
        expect(formaterNomClient('john', undefined)).toBeNull();
        expect(formaterNomClient(123, 'wick')).toBeNull();
    });

    it('retourne null si le prenom ou le nom est vide apres trim', () => {
        expect(formaterNomClient('   ', 'wick')).toBeNull();
        expect(formaterNomClient('john', '   ')).toBeNull();
    });
});
