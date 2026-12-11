const consentScript = document.currentScript;
const privacyUrl = consentScript.dataset.privacyUrl;
const inspectletEnabled = consentScript.hasAttribute('data-inspectlet');
const inspectletId = 1113787074;
const analyticsId = 'G-RK73EBSPG1';
let analyticsLoaded = false;

function loadInspectlet() {
    if (typeof window.__inspld !== 'undefined') return;

    window.__insp = window.__insp || [];
    window.__insp.push(['wid', inspectletId]);
    window.__inspld = 1;

    const script = document.createElement('script');
    script.async = true;
    script.id = 'inspsync';
    const hour = Math.floor(Date.now() / 3600000);
    script.src = 'https://cdn.inspectlet.com/inspectlet.js?wid=' + inspectletId + '&r=' + hour;
    document.head.append(script);
}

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
        // Reload after consent is cleared to stop the existing recorder.
        if (inspectletEnabled && analyticsLoaded) window.location.reload();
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

    if (inspectletEnabled) loadInspectlet();
}

window.cookieconsent.initialise({
    type: 'opt-in',
    revokable: true,
    // Existing choices did not cover session recording.
    cookie: { name: 'ca2_analytics_consent' },
    palette: {
        popup: { background: '#000' },
        button: { background: '#f1d600', text: '#000' }
    },
    content: {
        message: 'Allow optional analytics and session recording to help improve this website?',
        allow: 'Allow analytics',
        deny: 'Decline',
        link: 'Privacy policy',
        href: privacyUrl
    },
    onInitialise() { applyAnalyticsConsent(this.getStatus() === 'allow'); },
    onStatusChange() { applyAnalyticsConsent(this.getStatus() === 'allow'); },
    onRevokeChoice() { applyAnalyticsConsent(false); }
});
