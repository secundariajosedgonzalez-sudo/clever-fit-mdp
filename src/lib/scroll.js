export const WHATSAPP_URL =
    "https://wa.me/5492234487958?text=" +
    encodeURIComponent(
        "Hola Cleverfit! Quiero consultar por planes de gimnasio y pileta climatizada.",
    );

export const scrollToId = (hash) => {
    const el = document.querySelector(hash);
    if (!el) return;
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -68, duration: 1.3 });
    else el.scrollIntoView({ behavior: "smooth" });
};

export const scrollToTop = () => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
};
