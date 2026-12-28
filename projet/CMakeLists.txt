cmake_minimum_required(VERSION 3.15)
project(Trame LANGUAGES CXX)

add_executable(memoire
    src/main.cpp
    src/atelier/Atelier.cpp
    src/paysage/Paysage.cpp
    src/trame/Trame.cpp
    src/suivi/Suivi.cpp
    tests/Scenarios.cpp
)
target_include_directories(memoire PRIVATE src .)
target_compile_features(memoire PRIVATE cxx_std_14)
set_target_properties(memoire PROPERTIES CXX_EXTENSIONS OFF)
if(MSVC)
    target_compile_options(memoire PRIVATE /W4 /utf-8)
else()
    target_compile_options(memoire PRIVATE -Wall -Wextra -Wpedantic)
endif()

enable_testing()
add_test(NAME rendu_complet COMMAND memoire --test 1)
add_test(NAME annulation COMMAND memoire --test 2)
