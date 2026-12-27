// Catalogue du site : matières et synthèses. Une nouvelle synthèse s'ajoute ici (accueil, commentaires, plan du site).
// s : dossier dans /cours/, o : objet 3D, t : titre, i : intitulé court dans l'index, d : contenu, f : chiffres vérifiés
export const MATIERES=[
  {id:'comptabilite',nom:'Comptabilité générale',R:[
    {s:'comptabilite',nom:'Comptabilité',i:'7 chapitres',t:'Synthèse de comptabilité',d:'Principes de la comptabilité belge, PCMN, écritures au journal, TVA, stocks, salaires, immobilisés et fin d’exercice, avec des calculateurs.',f:'7 chapitres, 33 exercices corrigés, 49 questions'}]},
  {id:'mathematiques',nom:'Mathématiques 1',R:[
    {s:'mathematiques',nom:'Mathématiques',i:'4 chapitres',t:'Synthèse de mathématiques',d:'Théorie complète avec exemples et cas particuliers. Exercices du cours, des TP, du syllabus de remédiation et de l’interro corrigés, calculateurs et formulaires.',f:'4 chapitres, 109 exercices officiels corrigés'},
    {s:'mathematiques-exercices',nom:'Exercices de mathématiques',i:'242 exercices',t:'Syllabus d’exercices progressif',d:'Pour apprendre pas à pas : pourcentages, logarithmes, systèmes, matrices, fonctions et dérivées. Solutions masquées, version imprimable.',f:'36 étapes, 242 exercices corrigés'}]},
  {id:'microeconomie',nom:'Microéconomie',R:[
    {s:'microeconomie',nom:'Microéconomie',i:'7 chapitres',t:'Synthèse de microéconomie',d:'Offre, demande, intervention publique, coûts, concurrence, théorie des jeux et choix du consommateur, avec des graphiques à manipuler et des QCM.',f:'7 chapitres, un formulaire'},
    {s:'microeconomie-exercices',nom:'Exercices de microéconomie',i:'101 exercices',t:'Syllabus d’exercices pratiques',d:'Des petits calculs, une compétence à la fois, puis des exercices complets, avec les graphiques à tracer. Solutions masquées, version imprimable.',f:'7 chapitres, 101 exercices, 350 questions corrigées, 98 graphiques à tracer'},
    {s:'microeconomie-formulaire',o:'microeconomie',nom:'Formulaire de microéconomie',i:'Formulaire',t:'Formulaire de calcul',d:'Toutes les formules avec leurs méthodes et le piège, trois mini-exercices par formule, et les quatre structures de marché comparées. Calculateur, version imprimable.',f:'32 fiches de calcul, 291 mini-exercices'}]},
  {id:'statistique',nom:'Statistique',R:[
    {s:'statistique',nom:'Statistique',i:'8 chapitres',t:'Statistique descriptive',d:'Séries statistiques, tableaux, tendance centrale, dispersion, régression et corrélation, avec des calculateurs pas à pas.',f:'8 chapitres, 47 exercices, 4 calculateurs'}]},
  {id:'droit',nom:'Droit civil',R:[
    {s:'droit-civil',nom:'Droit civil',i:'7 parties',t:'Synthèse de droit civil',d:'Introduction au droit, preuve, sûretés, biens, propriété, droits réels d’usage, obligations et contrats.',f:'7 parties, 69 questions, 78 fiches à retourner'},
    {s:'droit-civil-examens',nom:'Examens blancs de droit',i:'Examens blancs',t:'Schémas et examens blancs',d:'Le cours en schémas, des exercices corrigés, un examen de 15 questions par partie et trois examens généraux de 30 questions.',f:'10 examens, 195 questions expliquées'}]},
  {id:'anglais',nom:'Anglais',R:[
    {s:'anglais',nom:'Anglais',i:'Units 1 à 28',t:'Synthèse d’anglais B2',d:'Grammaire et vocabulaire de Destination B2, Reviews et Progress Tests corrigés, The Firm, tableau des temps, conjugueur et test en ligne.',f:'28 Units, 97 questions de test en ligne'},
    {s:'anglais-prepositions',nom:'Prépositions anglaises',i:'Prépositions',t:'Les prépositions',d:'Temps et lieu, adjectifs et verbes avec leur préposition, pièges d’examen, QCM corrigé et formulaire.',f:'15 prépositions, 34 exercices'}]},
  {id:'neerlandais',nom:'Néerlandais',R:[
    {s:'neerlandais',nom:'Néerlandais',i:'Thema 1',t:'Nederlands op de werkvloer',d:'Vocabulaire en cartes, présent, construction de la phrase, nationalités, orthographe et exercices complétés du premier thème.',f:'Thema 1, 6 parties'}]},
];
export const SYNTHESES=MATIERES.flatMap(m=>m.R.map(r=>({...r,m:m.nom})));
