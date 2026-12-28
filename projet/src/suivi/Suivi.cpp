#include "Suivi.h"

void Suivi::construction() noexcept { ++creees_; }
void Suivi::destruction() noexcept { ++detruites_; }
int Suivi::creations() const noexcept { return creees_; }
int Suivi::destructions() const noexcept { return detruites_; }
int Suivi::vivantes() const noexcept { return creees_ - detruites_; }
