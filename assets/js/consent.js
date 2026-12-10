const privacyUrl = document.currentScript.dataset.privacyUrl;
const analyticsId = 'G-RK73EBSPG1';
let analyticsLoaded = false;

function applyAnalyticsConsent(allowed) {
    window['ga-disable-' + analyticsId] = !allowed;

    if (!allowed) {
        for (const cookie of document.cookie.split(';')) {
            const name = cookie.trim().split('=')[0];
            if (name === '_ga' || name.startsWith('_ga_')) {
                const expired = name + '=; Max-Age=0; Path=/';
                document.cookie = expired;
                document.cookie = expired + '; Domain=' + location.hostname;
            }
        }
        return;
    }
    if (analyticsLoaded) return;
    analyticsLoaded = true;

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', analyticsId);

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
    document.head.append(tag);

    // Add the owner's Inspectlet embed here once its site identifier is available.
}

window.cookieconsent.initialise({
    type: 'opt-in',
    revokable: true,
    palette: {
        popup: { background: '#000' },
        button: { background: '#f1d600', text: '#000' }
    },
    content: {
        message: 'Allow optional analytics cookies to help improve this website?',
        allow: 'Allow analytics',
        deny: 'Decline',
        link: 'Privacy policy',
        href: privacyUrl
    },
    onInitialise() { applyAnalyticsConsent(this.hasConsented()); },
    onStatusChange() { applyAnalyticsConsent(this.hasConsented()); },
    onRevokeChoice() { applyAnalyticsConsent(false); }
});
