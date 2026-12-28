#include "Paysage.h"
#include "trame/Trame.h"
#include <algorithm>
#include <cstdlib>

namespace {
constexpr Pixel nuit{16, 16, 43};
constexpr Pixel indigo{38, 33, 85};
constexpr Pixel mauve{89, 72, 180};
constexpr Pixel lilas{163, 135, 246};
constexpr Pixel rose{252, 160, 175};
constexpr Pixel lumiere{255, 243, 165};

// Motif deterministe. Le meme dessin donne la meme somme sur chaque machine.
int bruit(int x, int y) noexcept {
    unsigned n = 3917u * static_cast<unsigned>(x) + 7793u * static_cast<unsigned>(y);
    n = (n ^ (n >> 11)) * 2654435761u;
    return static_cast<int>((n >> 16) % 100);
}

Pixel degrade(Pixel a, Pixel b, int i, int n) noexcept {
    auto canal = [=](int u, int v) {
        return static_cast<std::uint8_t>((u * (n - i) + v * i) / n);
    };
    return {canal(a.r,b.r), canal(a.v,b.v), canal(a.b,b.b)};
}

void sapin(Trame& t, int x, int base, int hauteur, Pixel teinte) noexcept {
    for (int i = 0; i < hauteur; ++i) {
        const int largeur = (i < hauteur * 9 / 10) ? (i + i % 5 * 2) / 6 : 0;
        for (int k = -largeur; k <= largeur; ++k) {
            if (std::abs(k) < largeur || k == 0 || bruit(i,x+k) > 25)
                t.poser(x+k, base-hauteur+i, teinte);
        }
    }
}
}

void Paysage::dessiner(Trame& t) noexcept {
    // Ciel, lune et lac.
    for (int y = 0; y < Trame::cote; ++y) {
        for (int x = 0; x < Trame::cote; ++x) {
            const int grain = bruit(x, y);
            Pixel c;
            if (y < 81) {
                const int h = (y + (grain < 15 ? 1 : 0)) / 3 * 3;
                c = h < 39 ? degrade(indigo, mauve, h, 39)
                           : degrade(mauve, rose, h-39, 42);
                if (y < 45 && grain == 0) c = lilas;
                const int d = (x-80)*(x-80) + (y-45)*(y-45);
                if (d < 29*29) c = degrade(c, rose, (29*29-d)/6, 130);
                if (d <= 20*20) c = degrade(lumiere, {255,181,130}, (y-25)/3, 14);
                if (y > 46 && y < 61 && bruit(x/16, y) < 8) c = rose;
            } else {
                c = degrade(lilas, indigo, y-81, 47);
                if (bruit(x/6,y) < 24) c = degrade(c, mauve, 1, 2);
                const int reflet = std::abs(x - 80 + bruit(y,3)/7 - 7);
                if (reflet < 16 - (y-81)/4 && bruit(x/5,y) < 60)
                    c = (reflet < 6 && y < 103) ? lumiere : rose;
            }
            t.poser(x,y,c);
        }
    }

    for (int x : {14, 36, 57, 100, 113}) {
        const int y = 9 + bruit(x,17)/3;
        for (int i = -2; i <= 2; ++i) {
            t.poser(x+i, y, lilas);
            t.poser(x, y+i, lilas);
        }
        t.poser(x,y, lumiere);
    }
    for (int i = 0; i < 24; ++i)
        t.poser(27+i, 28-i/2, degrade(lumiere, mauve, i, 23));

    // Cretes successives et rives.
    for (int x = 0; x < Trame::cote; ++x) {
        const int relief = bruit(x/2,1)/30;
        const int pic = std::min(39 + std::abs(x-32)*4/5, 52 + std::abs(x-109)*3/4);
        const int fond = std::min(68, pic) + relief;
        const int rive = std::min(79, std::min(54 + x/3, 41 + (127-x)*2/3)) + relief;
        for (int y = fond; y <= 80; ++y) {
            Pixel c = x < 32 || (x > 78 && x < 109) ? mauve : lilas;
            if (y > fond + 5 + bruit(x,2)/13 || y > 67) c = mauve;
            t.poser(x,y,c);
        }
        for (int y = rive; y <= 80; ++y) t.poser(x,y,indigo);
        if (x%3 == 0) sapin(t,x,rive+3,4+bruit(x,6)/18,indigo);
        const int bord = std::min(84+x*2/3, 88+(127-x)/2) + relief;
        for (int y = bord; y < 128; ++y) t.poser(x,y,nuit);
        if (x%5 == 0 && (x < 50 || x > 102))
            sapin(t,x,bord+5,8+bruit(x,7)/7,nuit);
    }
    sapin(t,6,100,65,nuit);
    sapin(t,17,100,39,nuit);
    sapin(t,27,111,48,nuit);
    sapin(t,39,118,33,nuit);
    sapin(t,118,106,46,nuit);
    sapin(t,108,111,33,nuit);
}
