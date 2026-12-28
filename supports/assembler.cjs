// Facultatif. Reconstruit le fichier HTML autonome avec Node.js sans dépendance.
const fs = require('node:fs');
const path = require('node:path');
const entree = path.join(__dirname, 'presentation');
const sortie = path.join(__dirname, '..', 'livrables');
const lire = fichier => fs.readFileSync(path.resolve(entree, fichier), 'utf8');
const base64 = fichier => fs.readFileSync(path.resolve(entree, fichier)).toString('base64');
const bmp = base64('../commun/paysage.bmp');
fs.writeFileSync(path.join(entree,'pixels.js'), 'const bmp64='+JSON.stringify(bmp)+';\n');
const html = lire('index.html')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_,f) => '<style>'+lire(f)+'</style>')
  .replace(/<script src="([^"]+)"><\/script>/g, (_,f) => '<script>'+lire(f)+'</script>')
  .replace(/src="([^"]+\.(png|bmp))"/g, (_,f,ext) => 'src="data:image/'+ext+';base64,'+base64(f)+'"');
fs.mkdirSync(sortie,{recursive:true});
fs.writeFileSync(path.join(sortie, 'Trame_A_Presentation.html'), html);
console.log('Présentation autonome dans le dossier livrables.');
