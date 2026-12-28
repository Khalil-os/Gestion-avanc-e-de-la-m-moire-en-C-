#include "Scenarios.h"
#include "atelier/Atelier.h"
#include "suivi/Suivi.h"
#include "trame/Trame.h"
#include <iostream>

namespace {
void afficher(const char* version, const Suivi& s, std::uint32_t somme) {
    std::cout << version << "  creations=" << s.creations()
              << "  destructions=" << s.destructions()
              << "  vivantes=" << s.vivantes()
              << "  somme=" << somme << '\n';
}
}

bool tests::verifier(bool annule) {
    std::cout << (annule ? "\n[TEST 2] Annulation apres allocation\n"
                         : "\n[TEST 1] Rendu complet\n");
    Suivi manuel;
    Trame* secours = nullptr;
    const auto brut = Atelier::manuel(manuel, annule, secours);
    const Suivi avantNettoyage = manuel;

    // La trame serait perdue sans cette adresse de secours.
    // delete nullptr est sans effet dans le cas normal.
    delete secours;
    secours = nullptr;
    afficher("Manuel ", avantNettoyage, brut);
    if (annule) {
        std::cout << "Risque observe avant nettoyage. Apres secours : "
                  << manuel.vivantes() << " trame(s) vivante(s).\n";
    }

    Suivi automatique;
    const auto autoRendu = Atelier::automatique(automatique, annule);
    afficher("RAII   ", automatique, autoRendu);

    const bool manuelOK = avantNettoyage.creations() == 1
        && avantNettoyage.destructions() == (annule ? 0 : 1)
        && manuel.vivantes() == 0;
    const bool raiiOK = automatique.creations() == 1
        && automatique.destructions() == 1 && automatique.vivantes() == 0;
    const bool dessinOK = brut == autoRendu && (annule ? brut == 0 : brut > 0);
    const bool ok = manuelOK && raiiOK && dessinOK;
    std::cout << (ok ? "[OK]" : "[ECHEC]") << '\n';
    return ok;
}
