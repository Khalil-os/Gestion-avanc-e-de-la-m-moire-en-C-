#include "Trame.h"
#include "suivi/Suivi.h"
#include <fstream>

Trame::Trame(Suivi& suivi) noexcept : suivi_(suivi) {
    suivi_.construction();
}

Trame::~Trame() noexcept {
    suivi_.destruction();
}

void Trame::poser(int x, int y, Pixel couleur) noexcept {
    if (x >= 0 && x < cote && y >= 0 && y < cote) {
        pixels_[y * cote + x] = couleur;
    }
}

std::uint32_t Trame::somme() const noexcept {
    std::uint32_t total = 0;
    for (const Pixel& p : pixels_) {
        total += p.r + p.v + p.b;
    }
    return total;
}

namespace {
void ecrireEntier(std::ostream& sortie, unsigned valeur, int longueur) {
    for (int i = 0; i < longueur; ++i) {
        sortie.put(static_cast<char>(valeur & 255u));
        valeur >>= 8;
    }
}
}

bool Trame::enregistrerBmp(const char* fichier) const {
    std::ofstream sortie(fichier, std::ios::binary);
    if (!sortie) return false;

    // Format BMP 24 bits, sans compression. Chaque ligne occupe 384 octets.
    static_assert((cote * 3) % 4 == 0, "Alignement BMP requis");
    constexpr int taille = cote * cote * 3;
    sortie << "BM";
    ecrireEntier(sortie, 54 + taille, 4);
    ecrireEntier(sortie, 0, 4);
    ecrireEntier(sortie, 54, 4);
    ecrireEntier(sortie, 40, 4);
    ecrireEntier(sortie, cote, 4);
    ecrireEntier(sortie, cote, 4);
    ecrireEntier(sortie, 1, 2);
    ecrireEntier(sortie, 24, 2);
    ecrireEntier(sortie, 0, 4);
    ecrireEntier(sortie, taille, 4);
    for (int i = 0; i < 4; ++i) ecrireEntier(sortie, 0, 4);

    // BMP stocke les lignes du bas vers le haut, dans l'ordre bleu, vert, rouge.
    for (int y = cote - 1; y >= 0; --y) {
        for (int x = 0; x < cote; ++x) {
            const Pixel& p = pixels_[y * cote + x];
            sortie.put(static_cast<char>(p.b));
            sortie.put(static_cast<char>(p.v));
            sortie.put(static_cast<char>(p.r));
        }
    }
    sortie.close();
    return static_cast<bool>(sortie);
}
