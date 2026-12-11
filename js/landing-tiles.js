document.addEventListener("DOMContentLoaded", () => {
    const buttons = [...document.querySelectorAll(".landing-tile[data-panel]")];

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const panel = document.getElementById(button.dataset.panel);
            const shouldOpen = panel && panel.hidden;

            buttons.forEach((otherButton) => {
                otherButton.setAttribute("aria-expanded", "false");
                const otherPanel = document.getElementById(otherButton.dataset.panel);
                if (otherPanel) otherPanel.hidden = true;
            });

            if (shouldOpen) {
                panel.hidden = false;
                button.setAttribute("aria-expanded", "true");
            }
        });
    });
});
