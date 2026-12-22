(() => {
    const layout = document.getElementById('authLayout');
    if (!layout || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const swapPanels = () => {
        const panels = Array.from(layout.children);
        const previousPositions = panels.map((panel) => panel.getBoundingClientRect());
        layout.classList.toggle('is-swapped');

        panels.forEach((panel, index) => {
            const currentPosition = panel.getBoundingClientRect();
            const deltaX = previousPositions[index].left - currentPosition.left;
            const deltaY = previousPositions[index].top - currentPosition.top;

            if (deltaX || deltaY) {
                panel.animate(
                    [
                        { transform: `translate(${deltaX}px, ${deltaY}px)` },
                        { transform: 'translate(0, 0)' }
                    ],
                    { duration: 1400, easing: 'cubic-bezier(0.2, 0.7, 0.25, 1)' }
                );
            }
        });
    };

    let swapTimer = window.setInterval(swapPanels, 12000);
    const stopSwapping = () => {
        window.clearInterval(swapTimer);
        swapTimer = null;
    };

    layout.addEventListener('pointerdown', stopSwapping, { once: true });
    layout.addEventListener('focusin', stopSwapping, { once: true });
})();
