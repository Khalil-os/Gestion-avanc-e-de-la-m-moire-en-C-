#pragma once
#include <cstdint>

class Trame;
class Suivi;

class Atelier {
public:
    // Version de demonstration. Le test conserve une adresse de secours.
    static std::uint32_t manuel(Suivi& suivi, bool annule, Trame*& secours);
    static std::uint32_t automatique(Suivi& suivi, bool annule);
    static bool exporter(const char* fichier);
};
