#include "atelier/Atelier.h"
#include "tests/Scenarios.h"
#include <exception>
#include <iostream>
#include <string>

namespace {
void aide() {
    std::cout << "memoire                  Lancer les deux tests\n"
              << "memoire --test 1         Rendu complet\n"
              << "memoire --test 2         Annulation apres allocation\n"
              << "memoire --image          Ecrire paysage.bmp dans le dossier courant\n";
}
}

int main(int argc, char* argv[]) {
    try {
        std::cout << "TRAME / Gestion avancee de la memoire en C++\n";
        if (argc == 1) {
            const bool normal = tests::verifier(false);
            const bool annulation = tests::verifier(true);
            return normal && annulation ? 0 : 1;
        }
        const std::string option = argv[1];
        if (argc == 3 && option == "--test") {
            const std::string cas = argv[2];
            if (cas == "1" || cas == "2") return tests::verifier(cas == "2") ? 0 : 1;
        }
        if (argc == 2 && option == "--image") {
            if (!Atelier::exporter("paysage.bmp")) {
                std::cerr << "Impossible d'ecrire paysage.bmp\n";
                return 1;
            }
            std::cout << "Image enregistree : paysage.bmp (128 x 128, RVB)\n";
            return 0;
        }
        aide();
        return argc == 2 && option == "--aide" ? 0 : 2;
    } catch (const std::exception& erreur) {
        std::cerr << "Erreur : " << erreur.what() << '\n';
        return 1;
    }
}
