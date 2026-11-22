
document.querySelector('#timestamp').value = new Date().toISOString();

document.querySelectorAll('.level-card a[data-modal]').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        const modal = document.getElementById(link.dataset.modal);

        if (modal) {
            modal.showModal();
        }
    });
});

document.querySelectorAll('dialog').forEach((dialog) => {
    const closeButton = dialog.querySelector('.close-modal');

    if (closeButton) {
        closeButton.addEventListener('click', () => {
            dialog.close();
        });
    }

    dialog.addEventListener('click', (e) => {
        const box = dialog.getBoundingClientRect();

        const outside =
            e.clientX < box.left ||
            e.clientX > box.right ||
            e.clientY < box.top ||
            e.clientY > box.bottom;

        if (outside) {
            dialog.close();
        }
    });
});
