import { formaterNomClient } from '../src/public/js/util/utils.js';

describe('formaterNomClient', () => {


    it('UNIT-UTIL-01 : formate correctement un prenom et un nom standard', () => {
        expect(formaterNomClient('john', 'wick')).toBe('John WICK');
    });

    it('UNIT-UTIL-02 : ignore les espaces inutiles et applique la casse attendue', () => {
        expect(formaterNomClient('  aLICE  ', '  duPONT ')).toBe('Alice DUPONT');
    });

    it('UNIT-UTIL-03 : retourne null si le prenom ou le nom ne sont pas des string', () => {
        expect(formaterNomClient(null, 'wick')).toBeNull();
        expect(formaterNomClient('john', undefined)).toBeNull();
        expect(formaterNomClient(123, 'wick')).toBeNull();
    });

    it('UNIT-UTIL-04 : retourne null si le prenom ou le nom est vide apres trim', () => {
        expect(formaterNomClient('   ', 'wick')).toBeNull();
        expect(formaterNomClient('john', '   ')).toBeNull();
    });


    /*
        ----------------------------------------------------------------------
            ____                    _             ____  _______     __
            |  _ \ ___  _   _ _ __  | | ___  ___  |  _ \| ____\ \   / /
            | |_) / _ \| | | | '__| | |/ _ \/ __| | | | |  _|  \ \ / / 
            |  __/ (_) | |_| | |    | |  __/\__ \ | |_| | |___  \ V /  
            |_|   \___/ \__,_|_|    |_|\___||___/ |____/|_____|  \_/   

        ----------------------------------------------------------------------

        Pour correctement et plus finement tester cette méthode, il faut tenir compte des spécificités de Javascript.

        En effet, lors d'un appel de méthode Javascript permet par exemple que l'un des arguments prévus puisse :
        - ne pas être fourni/transmis
        - l'être avec un "mauvais" type de données
        
        En clair, si une telle méthode devait exister :

            int additionne(int a, int b)

        rien n'empêcherait de l'appeler ainsi :

            additionne('coucou')
            additionne('coucou', 17, null, "wow !")
            additionne(17)
            additionne(additionne,"outch!")            
        
        Wow ! Du coup, comment se comportera-t-elle ? Fonctionnera-t-elle comme prévu face à tous les cas possibles ?
        
        Rappel, en Javascript les types de base sont :
            - null
            - undefined
            - Boolean
            - Number
            - BigInt
            - NaN
            - String
            - Symbol
            - Date
            - Object

        Le type est automatiquement déduit de ce que vous écrivez : 17 sera automatiquement vu comme un nombre sans avoir besoin de
        le dire, tout comme "" sera automatiquement vu comme une chaîne.

        Et Javascript les regroupe ainsi lorsqu'on lui demande le type d'une variable à l'aide de l'opérateur "typeof" :
            - "undefined" pour tout paramètre non fourni ou explicitement fourni avec cette valeur `undefined`
            - "object" pour une valeur fournie null
            - "boolean" pour une valeur de type Boolean
            - "number" pour une valeur (entière ou pas) de type Number
            - "bigint" pour grand entier de type BigInt (nouveauté d'ECMAScript 2020)
            - "string" pour une chaîne de caractère
            - "symbol" pour les symboles (nouveauté d'ECMAScript 6 / 2015)
            - "function" pour les objets Function (au sens ECMA-262, un objet qui implémente [[Call]])
            - "object" pour tout autre objet ou si null

        De ce fait, ces égalités seront toujours vraies :
            typeof 37 === "number";
            typeof 3.14 === "number";
            typeof Infinity === "number";
            typeof NaN === "number";

            typeof 42n === "bigint";

            typeof "" === "string";
            typeof "1" === "string"; // on a ici un nombre écrit sous forme d'une chaîne
            typeof "bla" === "string";
            typeof `blabla` === "string";

            typeof true === "boolean";
            typeof false === "boolean";

            typeof undefined === "undefined";
            typeof variableNonDeclaree === "undefined";

            typeof null === "object";
            typeof { a: 1 } === "object";

            typeof [1, 2, 4] === "object";

            typeof new Date() === "object";
            typeof /regex/ === "object";

            typeof new Boolean(true) === "object";
            typeof new Number(1) === "object";
            typeof new String("abc") === "object";

            typeof function () {} === "function";
            typeof class C {} === "function";
            typeof Math.sin === "function";

        Ce qui nous amène à comment tester une méthode...

        Au vu de ce qui précède, en plus des cas classiques (Java), il faut impérativement tester l'absence de paramètre attendu et un éventuel type inadéquat.

        En clair, pour une chaîne de caractères en plus des cas classiques et bonnes pratiques XP :
        - (1) null
        - (2) vide
        - (3) bonne
        - (4) mauvaise (s'il y en a des "mauvais")
        il faudra en plus tester (pour chaque paramètre) :
        - (5) undefined
        - (6) "wrong type"

        Voici du coup des tests unitaires plus complets pour cette méthode :

    */

    it('UNIT-UTIL-05 : Tests unitaires plus complets poussés...', () => {

        const callWithAllPossibleWrongParms = [
            null,
            "",
            undefined,
            17,
            22.3,
            17n,
            [1, 2, 3],
            { a: 1 },
            new Date(),
            /regex/
        ];

        // Tester d'un coup plus ou moins tous les 10 x 10 = 100 cas qui doivent échouer...
        for (let i = 0; i < callWithAllPossibleWrongParms.length; i++) {
            const wrongParm1 = callWithAllPossibleWrongParms[i];
            for (let j = 0; j < callWithAllPossibleWrongParms.length; j++) {
                const wrongParm2 = callWithAllPossibleWrongParms[j];

                expect(formaterNomClient(wrongParm1, wrongParm2)).toBeNull();
            }
        }

        // Tester ensuite tous les cas devant réussir, en prenant soint de jouer avec les limites du cahier de charges de cette méthode
        // (elle traite différemment le 1er caractère des suivants) et aussi des caractères accentués qui peuvent être mis en majuscule et
        // ceux qui ne le peuvent pas...
        expect(formaterNomClient('j', 'w')).toBe('J W');
        expect(formaterNomClient('J', 'W')).toBe('J W');
        expect(formaterNomClient('jo', 'wi')).toBe('Jo WI');
        expect(formaterNomClient('jO', 'Wi')).toBe('Jo WI');
        expect(formaterNomClient('JO', 'wI')).toBe('Jo WI');

        expect(formaterNomClient('     é      ', '      éèêë       ')).toBe('É ÉÈÊË');

        const viciousContent = '$£,.-#   "   \'   +<>';
        expect(formaterNomClient(viciousContent, viciousContent)).toBe(viciousContent + ' ' + viciousContent);
    });

});
