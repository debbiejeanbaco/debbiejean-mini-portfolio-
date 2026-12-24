
// =====================================
// DEBBIEVERSE BUTTON
// =====================================

if (modeToggle) {

    modeToggle.addEventListener("click", () => {

        if (magicWorld && magicWorld.classList.contains("active")) {

            exitDebbieverse();

        } else {

            enterDebbieverse();

        }

    });

}
