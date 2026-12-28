// Présentation et rapport utilisent les mêmes extraits et les mêmes références.
const equipe = {
  groupe: 'Groupe Trame',
  membres: ['Taha Nasseh', 'Khalil Riad', 'Younes Ourahma']
};
const sources = [
 ['Allocation dynamique et fuites', 'cppreference, new expression', 'https://en.cppreference.com/cpp/language/new'],
 ['Destruction et désallocation', 'cppreference, delete expression', 'https://en.cppreference.com/cpp/language/delete'],
 ['Propriété exclusive', 'cppreference, std::unique_ptr', 'https://en.cppreference.com/cpp/memory/unique_ptr'],
 ['Construction en C++14', 'cppreference, std::make_unique', 'https://en.cppreference.com/cpp/memory/unique_ptr/make_unique'],
 ['Gestion des ressources', 'C++ Core Guidelines, R.1, R.5, R.11 et R.21', 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-resource']
];

const extraits = {
  duree: 'Trame locale(suivi);\nTrame* p = new Trame(suivi);\n// Utilisation des deux trames\ndelete p;',
  cycle: 'Trame* p = new Trame(suivi);\nPaysage::dessiner(*p);\nconst auto total = p->somme();\ndelete p;',
  suivi: 'Trame::Trame(Suivi& suivi) noexcept\n    : suivi_(suivi) {\n    suivi_.construction();\n}\n\nTrame::~Trame() noexcept {\n    suivi_.destruction();\n}',
  manuel: 'Trame* p = new Trame(suivi);\nsecours = p;\n\nif (annule) return 0;\nPaysage::dessiner(*p);\nconst auto total = p->somme();\ndelete p;\nsecours = nullptr;\nreturn total;',
  fuite: 'Trame* p = new Trame(suivi);\nif (annule) return 0;\nPaysage::dessiner(*p);\ndelete p;',
  auto: 'auto p = std::make_unique<Trame>(suivi);\nif (annule) return 0;\nPaysage::dessiner(*p);\nreturn p->somme();',
  controle: 'Trame* secours = nullptr;\nconst auto brut = Atelier::manuel(manuel, annule, secours);\nconst Suivi avantNettoyage = manuel;\ndelete secours;\nsecours = nullptr;',
  commandes: '.\\compiler.bat\n.\\bin\\memoire.exe --test 1\n.\\bin\\memoire.exe --test 2\n.\\bin\\memoire.exe --image'
};
const echapper = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function coloration(texte, lignes=[]) {
  return texte.split('\n').map((ligne, i) => {
    const contenu = echapper(ligne).replace(/(\/\/.*)|\b(if|new|delete|const|return|auto|noexcept|nullptr|bool|void|static|int)\b|\b(Trame|Atelier|Suivi|Paysage|std|Pixel)\b|\b(\w+)(?=\(|&lt;)/g,
      (t,commentaire,mot,type) => '<span class="'+(commentaire?'cm':mot?'kw':type?'tp':'fn')+'">'+t+'</span>');
    return '<span class="line'+(lignes.includes(i+1)?' hot':'')+'">'+contenu+'</span>';
  }).join('');
}

function initialiser() {
  document.querySelectorAll('[data-groupe]').forEach(n => n.textContent=equipe.groupe);
  document.querySelectorAll('[data-equipe]').forEach(n => n.innerHTML=equipe.membres.map(x=>'<span>'+x+'</span>').join(' '));
  document.querySelectorAll('[data-code]').forEach(n => {
    const code = extraits[n.dataset.code] || n.textContent.trim();
    n.classList.add('listing');
    n.innerHTML = coloration(code, (n.dataset.hot||'').split(',').map(Number));
  });
  document.querySelectorAll('[data-sources]').forEach(n => n.innerHTML = sources.map(([thema,titre,url])=>
    '<div><b>'+thema+'</b><a target="_blank" rel="noopener" href="'+url+'">'+titre+'</a></div>').join(''));
}
initialiser();
