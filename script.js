document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
    const pageSections = navLinks
        .map((link) => {
            const id = link.getAttribute("href");
            return id ? document.querySelector(id) : null;
        })
        .filter(Boolean);

    // Highlight navigation item based on visible section.
    const setActiveLink = (id) => {
        navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }
                });
            },
            { rootMargin: "-35% 0px -55% 0px", threshold: 0.1 }
        );

        pageSections.forEach((section) => {
            sectionObserver.observe(section);
        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        pageSections.forEach((section) => {
            section.classList.add("reveal");
            revealObserver.observe(section);
        });
    }

    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", async () => {
            const email = "pierre.vanniekerk@example.com";
            const defaultText = "Copy Email";

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                } else {
                    throw new Error("Clipboard API not available");
                }

                copyEmailBtn.textContent = "Email Copied";
                copyEmailBtn.setAttribute("aria-label", "Email copied to clipboard");
            } catch {
                copyEmailBtn.textContent = "Copy Unavailable";
                copyEmailBtn.setAttribute("aria-label", "Copy to clipboard not available");
            }

            window.setTimeout(() => {
                copyEmailBtn.textContent = defaultText;
                copyEmailBtn.removeAttribute("aria-label");
            }, 1600);
        });
    }
});
