const downloadActions = document.querySelectorAll('.js-download');
const toast = document.querySelector('.toast');

const showToast = (message) => {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('toast--visible');

    setTimeout(() => {
        toast.classList.remove('toast--visible');
    }, 2600);
};

downloadActions.forEach(button => {
    button.addEventListener('click', (event) => {
        event.preventDefault();

        const version = button.dataset.version || '26-32';
        const href = button.href || 'https://www.mediafire.com/file/9x6ssnsf4qn5osf/Minecraft-App-26-32.apk/file';

        showToast(`Iniciando descarga de Minecraft App v${version}...`);

        setTimeout(() => {
            window.location.href = href;
        }, 260);
    });
});