# Trame — Gestion avancée de la mémoire en C++

**Mini-projet 2026–2027 · Sujet A · Groupe Trame**

Taha Nasseh, Khalil Riad et Younes Ourahma

Le programme dessine un paysage de 128 × 128 pixels. Que devient l’image si le rendu s’arrête juste après l’allocation ? Deux scénarios comparent un pointeur brut et un propriétaire automatique.

## Démarrage rapide

1. Extraire l’archive entière avant de lancer les fichiers.
2. Sous Windows, ouvrir **[projet/demo.bat](projet/demo.bat)** pour exécuter les deux tests et, si souhaité, recréer le paysage. Le programme affiche les résultats avant de fermer la fenêtre.
3. Ouvrir **[la présentation animée](livrables/Trame_A_Presentation.html)** dans Chrome ou Edge. Ce fichier fonctionne seul, sans serveur ni connexion.
4. Consulter **[le guide de présentation](preparation_video/Guide_video.md)** pour préparer le passage de chacun.

## Diaporama

| Commande | Fonction |
|---|---|
| Flèches, espace ou balayage horizontal | Changer de diapositive |
| F | Activer ou quitter le plein écran |
| S ou clic sur le numéro | Ouvrir le sommaire |
| N | Afficher le nom de l’intervenant et ses notes |
| Échap | Fermer les notes ou le sommaire |
| Début, Fin | Aller à la première ou à la dernière diapositive |
| R sur la diapositive 11 | Rejouer l’annulation |

À la diapositive 3, survoler le paysage pour lire les valeurs RVB d’un pixel. À la diapositive 11, mettre la simulation en pause pour avancer étape par étape. Si le système réduit les animations, utiliser les commandes manuelles.

## Compilation et tests

Depuis le dossier racine de l’archive, exécuter dans PowerShell avec MinGW installé et accessible dans le PATH.

```powershell
cd projet
.\compiler.bat
.\bin\memoire.exe --test 1
.\bin\memoire.exe --test 2
.\bin\memoire.exe --image
```

Sans argument, `memoire.exe` exécute les deux tests. L’option `--image` crée ou remplace `paysage.bmp` dans le dossier courant. `--aide` récapitule les options. Le rendu ne nécessite aucune bibliothèque graphique.

Pour Visual Studio ou un autre compilateur C++14, ouvrir le dossier `projet` comme projet CMake, ou utiliser les commandes suivantes depuis ce dossier avec CMake et CTest 3.20 ou plus récents.

```sh
cmake -S . -B build
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
```

Avec le générateur Visual Studio, le programme se trouve dans `build/Release/memoire.exe`. Avec un générateur à configuration unique sous Linux, utiliser `./build/memoire`.

### Résultats de référence

| Essai | Trames vivantes en manuel au retour | Trames vivantes avec RAII | Somme RVB |
|---|---:|---:|---:|
| Rendu complet | 0 | 0 | 4 377 737 |
| Annulation | 1 | 0 | 0 |

Le second test conserve temporairement l’adresse de secours et copie les compteurs avant le nettoyage. Le résultat attendu est donc une trame vivante au retour de la version manuelle, puis zéro après le nettoyage. Aucun objet Trame ne subsiste à la fin de l’essai. La valeur `[OK]` signifie que les vérifications du scénario sont satisfaites.

## Organisation des fichiers

| Dossier ou fichier | Contenu |
|---|---|
| `projet/src/main.cpp` | Choix de la commande et codes de retour |
| `projet/src/trame/` | Objet image, somme des couleurs et export BMP |
| `projet/src/suivi/` | Compteurs de durée de vie |
| `projet/src/paysage/` | Dessin de la scène |
| `projet/src/atelier/` | Versions manuelle et RAII |
| `projet/tests/` | Vérifications et nettoyage de secours |
| `projet/bin/` | Exécutable Windows compilé avec MinGW |
| `supports/commun/` | Palette, identité, sources, image et extraits de code |
| `supports/presentation/` | HTML, styles, animations et données de l’image |
| `supports/rapport/` | Source HTML du rapport et styles A4 |
| `livrables/` | Présentation HTML autonome, présentation PDF et rapport PDF |
| `preparation_video/` | Guide de tournage et montage de répétition sans voix |

## Mettre à jour les supports

Modifier les sources dans `supports`. Les deux fichiers `index.html` s’ouvrent directement dans un navigateur. Pour produire de nouveaux PDF, utiliser **Imprimer**, choisir **Enregistrer au format PDF**, activer les arrière-plans, supprimer les marges et les en-têtes automatiques et conserver une échelle de 100 %. Le CSS précise le format 16:9 du diaporama et le format A4 du rapport.

Après modification, la commande facultative `node supports/assembler.cjs` lancée depuis la racine réunit les styles, les scripts et les images dans le fichier autonome de présentation. Node.js n’est nécessaire que pour cette opération. Les supports conservent une copie du BMP pour fonctionner même si le dossier de compilation change.

## Remise

Le cahier des charges prévoit trois fichiers. Le diaporama PDF et le rapport PDF se trouvent dans `livrables`. La vidéo finale `Trame_A_Video.mp4` reste à enregistrer avec vos voix, la présentation, l’explication du code et les deux exécutions. Le fichier de répétition est muet. La date indiquée dans le cahier des charges est le **24 janvier 2027 inclus**.
