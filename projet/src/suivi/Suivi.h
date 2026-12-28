#pragma once

// Un compteur par essai. Il doit vivre plus longtemps que les trames observees.
class Suivi {
public:
    void construction() noexcept;
    void destruction() noexcept;
    int creations() const noexcept;
    int destructions() const noexcept;
    int vivantes() const noexcept;

private:
    int creees_ = 0;
    int detruites_ = 0;
};
