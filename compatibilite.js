const fs = require('fs');

const vehicules = JSON.parse(fs.readFileSync(__dirname + '/vehicules.json', 'utf8'));
const catalogue = JSON.parse(fs.readFileSync(__dirname + '/pieces.json', 'utf8'));

/**
 * Retourne la liste des pièces compatibles avec un modèle de véhicule donné.
 * Applique 2 types de règles :
 *  - "modele_id_explicite" : la pièce liste explicitement les modèles compatibles
 *  - toute autre règle : on compare specs[regle] du véhicule à valeur_requise de la pièce
 */
function getPiecesCompatibles(modeleId) {
  const modele = vehicules.modeles.find(m => m.id === modeleId);
  if (!modele) throw new Error(`Modèle inconnu : ${modeleId}`);

  return catalogue.pieces.filter(piece => {
    const regle = piece.compatibilite.regle;
    const valeurRequise = piece.compatibilite.valeur_requise;

    if (regle === 'modele_id_explicite') {
      return valeurRequise.includes(modele.id);
    }

    const valeurVehicule = modele.specs[regle];
    if (valeurVehicule === undefined) return false;
    return valeurVehicule === valeurRequise;
  });
}

module.exports = { getPiecesCompatibles };

// ---- Auto-test si lancé directement ----
if (require.main === module) {
  const modeleTest = 'yamaha-yz250f-2011';
  const resultat = getPiecesCompatibles(modeleTest);
  console.log(`Pièces compatibles avec ${modeleTest} :`);
  resultat.forEach(p => console.log(` - ${p.id} (${p.nom})`));
  console.log(`\nTotal attendu : 4 pièces (2 roues, 1 guidon, 1 kit déco)`);
  console.log(`Total obtenu  : ${resultat.length} pièces`);
  console.log(resultat.length === 4 ? '✅ Test OK' : '❌ Test ÉCHOUÉ');
}
