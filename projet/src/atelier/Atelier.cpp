#include "Atelier.h"
#include "paysage/Paysage.h"
#include "suivi/Suivi.h"
#include "trame/Trame.h"
#include <memory>

std::uint32_t Atelier::manuel(Suivi& suivi, bool annule, Trame*& secours) {
    Trame* p = new Trame(suivi);
    secours = p; // Le test pourra nettoyer l'objet apres la mesure.

    if (annule) return 0; // Le risque : ce retour saute delete.
    Paysage::dessiner(*p);
    const auto total = p->somme();
    delete p;
    secours = nullptr;
    return total;
}

std::uint32_t Atelier::automatique(Suivi& suivi, bool annule) {
    auto p = std::make_unique<Trame>(suivi);
    if (annule) return 0;
    Paysage::dessiner(*p);
    return p->somme();
} // Le destructeur de p detruit la trame sur les deux chemins.

bool Atelier::exporter(const char* fichier) {
    Suivi suivi;
    auto image = std::make_unique<Trame>(suivi);
    Paysage::dessiner(*image);
    return image->enregistrerBmp(fichier);
}
