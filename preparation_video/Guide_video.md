# Guide de tournage du groupe Trame

Le [montage de répétition](Trame_A_Repetition.mp4) dure six minutes. Il est muet et présente les extraits du projet et les résultats recueillis lors des essais. Les durées ci-dessous servent de repères. Vous pouvez adapter le rythme de la prise finale.

**Pour la remise**, enregistrez votre écran avec les trois voix. Chacun se présente au début de son passage et reformule les idées avec ses propres mots. La webcam est facultative.

## Première partie — Diaporama

Ouvrez le [diaporama animé](../livrables/Trame_A_Presentation.html). Appuyez sur **F** pour le plein écran. La touche **N** affiche les notes de la diapositive pendant les répétitions. Elles sont visibles dans la capture, pensez à les fermer pour votre présentation.

### Taha Nasseh, de 00:00 à 01:24

| Début | Diapo | Idée à expliquer |
|---|---:|---|
| 00:00 | 1 | Présenter les trois membres, le sujet A et le paysage. |
| 00:08 | 2 | Poser la question du sort de l’image si le rendu s’arrête avant le dessin. |
| 00:20 | 3 | Déplacer le curseur sur un pixel. Expliquer le calcul de 48 Kio de données RVB. |
| 00:35 | 4 | Distinguer la variable locale qui contient l’adresse et la trame créée dynamiquement. |
| 00:53 | 5 | Suivre la création par `new`, le dessin, la lecture de la somme puis la destruction par `delete`. |
| 01:08 | 6 | Expliquer les quatre classes. Demander comment observer une destruction une fois la fonction terminée. |

### Khalil Riad, de 01:24 à 03:00

| Début | Diapo | Idée à expliquer |
|---|---:|---|
| 01:24 | 7 | Le constructeur et le destructeur mettent à jour un compteur qui survit à la trame. |
| 01:39 | 8 | Sur le chemin normal, la somme est prête avant `delete p`. |
| 01:56 | 9 | Montrer la ligne `return 0` et préciser pourquoi la perte de la seule adresse provoquerait une fuite. |
| 02:12 | 10 | Le propriétaire local créé par `make_unique` libère la ressource à la sortie du bloc. |
| 02:30 | 11 | Suivre les compteurs de la simulation et commenter le passage de un à zéro avec RAII. |
| 02:46 | 12 | Distinguer la copie du bilan et le nettoyage effectué ensuite par le test. |

### Younes Ourahma, de 03:00 à 04:15

| Début | Diapo | Idée à expliquer |
|---|---:|---|
| 03:00 | 13 | Montrer les commandes et rappeler que `make_unique` demande au moins C++14. |
| 03:12 | 14 | Interpréter la somme positive identique et les deux compteurs à zéro. |
| 03:26 | 15 | Expliquer pourquoi une trame reste vivante dans la version manuelle au moment de la mesure. |
| 03:42 | 16 | Préciser que 4,69 Mio est une projection sans secours pour 100 annulations. |
| 03:54 | 17 | Répondre à la question initiale et rappeler la possibilité d’un objet local. |
| 04:07 | 18 | Citer les références puis passer à l’éditeur. |

## Deuxième partie — Éditeur et terminal

Ouvrez le dossier `projet` dans votre éditeur. Augmentez la taille de la police et préparez les fichiers dans trois onglets. Le montage présente des extraits et les sorties réelles du programme. Pour l’enregistrement final, montrez votre éditeur puis lancez les commandes devant le groupe.

| Temps | Personne | Action |
|---|---|---|
| 04:15 | Taha | Ouvrir `src/trame/Trame.h`. Montrer le tableau, la référence à `Suivi`, le constructeur et le destructeur. |
| 04:30 | Khalil | Ouvrir `src/atelier/Atelier.cpp`. Comparer les deux chemins de sortie dans les deux fonctions. |
| 04:50 | Younes | Ouvrir `tests/Scenarios.cpp`. Montrer la copie `avantNettoyage` avant `delete secours`. |
| 05:06 | Taha | Compiler avec `.\compiler.bat` dans le terminal PowerShell du dossier `projet`. |
| 05:16 | Khalil | Lancer `.\bin\memoire.exe --test 1`. Montrer les deux sommes et le nombre de destructions. |
| 05:30 | Younes | Lancer `.\bin\memoire.exe --test 2`. Lire les compteurs avant et après le nettoyage. |
| 05:46 | Ensemble | Si souhaité, générer l’image avec `.\bin\memoire.exe --image` et l’ouvrir. Conclure sur les deux résultats. |

## Questions à préparer

**Pourquoi ne pas appeler deux fois delete ?** Après une première libération, le pointeur n’est plus valide. Le programme remet le pointeur de secours à `nullptr` sur le chemin normal. `delete nullptr` reste sans effet.

**Pourquoi le test 2 réussit-il alors que le compteur indique 1 ?** Nous cherchons à reproduire le défaut de la version manuelle. Le test vérifie sa présence, libère la trame puis vérifie que la version corrigée la détruit sans intervention.

**Les compteurs prouvent-ils que le programme entier ne fuit jamais ?** Ils suivent uniquement les objets `Trame` dans les scénarios exécutés.

**Pourquoi ne pas écrire simplement une variable locale ?** Cette solution conviendrait aussi à la scène. L’allocation dynamique nous permet ici d’étudier la différence de durée de vie entre une variable et l’objet qu’elle désigne.

## Avant le dépôt sur Classroom

- Vérifier le son de chaque intervenant, les noms et la lisibilité du code.
- Vérifier que la vidéo contient la compilation et les deux essais commentés.
- Préparer `Trame_A_Presentation.pdf`, `Trame_A_Rapport.pdf` et votre enregistrement `Trame_A_Video.mp4`.
- Garder le montage de répétition pour l’entraînement.
