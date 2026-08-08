const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const faqItems = document.querySelectorAll('.faq-item');
const versionCards = document.querySelectorAll('.js-version');
const downloadButtons = document.querySelectorAll('.js-download');
const toast = document.querySelector('.toast');

let activeVersion = '26-32';

const setActiveVersion = (version) => {
    activeVersion = version;

    const mediafireHref = 'https://www.mediafire.com/file/9x6ssnsf4qn5osf/Minecraft-App-26-32.apk/file';

    versionCards.forEach(card => {
        card.classList.toggle(
            'active',
            card.dataset.version === version
        );
    });

    downloadButtons.forEach(button => {
        button.dataset.version = version;
        button.href = mediafireHref;

        if (button.classList.contains('button--primary')) {
            button.textContent = `Descargar ${version}`;
        }
    });
};

/* MENÚ MÓVIL */
navToggle?.addEventListener('click', () => {
    const expanded =
        navToggle.getAttribute('aria-expanded') === 'true';

    navToggle.setAttribute(
        'aria-expanded',
        String(!expanded)
    );

    siteNav?.classList.toggle('open');
});

/* CAMBIO DE VERSIÓN */
versionCards.forEach(card => {
    card.addEventListener('click', () => {
        setActiveVersion(card.dataset.version);
    });
});

/* FAQ */
faqItems.forEach(item => {
    const button = item.querySelector('.faq-question');

    button?.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        faqItems.forEach(faqItem => {
            faqItem.classList.remove('active');
        });

        if (!isActive) {
            item.classList.add('active');
        }
    });
});

/* MENSAJE DE DESCARGA */
const showToast = (message) => {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('toast--visible');

    setTimeout(() => {
        toast.classList.remove('toast--visible');
    }, 2600);
};

/* CERRAR MENÚ AL HACER CLIC AFUERA */
window.addEventListener('click', (event) => {
    if (
        siteNav &&
        !siteNav.contains(event.target) &&
        !navToggle?.contains(event.target)
    ) {
        siteNav.classList.remove('open');

        navToggle?.setAttribute(
            'aria-expanded',
            'false'
        );
    }
});

/* VOLVER AL INICIO AL CARGAR */
window.addEventListener('DOMContentLoaded', () => {
    if (window.location.hash !== '#home') {
        window.location.replace('#home');

        window.scrollTo({
            top: 0,
            left: 0
        });
    }
});

/* VERSIÓN INICIAL */
setActiveVersion(activeVersion);