#pragma once
#include <array>
#include <cstdint>

class Suivi;

struct Pixel {
    std::uint8_t r, v, b;
};

// Le tableau de pixels fait partie de l'objet. Il n'y a pas de second new.
class Trame {
public:
    static constexpr int cote = 128;
    explicit Trame(Suivi& suivi) noexcept;
    ~Trame() noexcept;
    Trame(const Trame&) = delete;
    Trame& operator=(const Trame&) = delete;

    void poser(int x, int y, Pixel couleur) noexcept;
    std::uint32_t somme() const noexcept;
    bool enregistrerBmp(const char* fichier) const;

private:
    Suivi& suivi_;
    std::array<Pixel, cote * cote> pixels_{};
};

static_assert(sizeof(Pixel) == 3, "Un pixel RVB doit occuper trois octets");
