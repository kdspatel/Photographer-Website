gsap.registerPlugin(ScrollTrigger);



/* =========================
   LENIS
========================= */

const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    smoothTouch: false
});


/* =========================
   GSAP + LENIS
========================= */

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

// gsap.ticker.lagSmoothing(0);

/* =========================
   NAVBAR SHOW / HIDE
========================= */

const navbar = document.querySelector(".navbar");


lenis.on("scroll", ({ scroll, direction }) => {

    // Always visible at the very top
    if (scroll <= 50) {

        gsap.to(navbar, {
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: true
        });

        return;
    }


    // Direction = 1 → scrolling DOWN
    if (direction === 1) {

        gsap.to(navbar, {
            y: "-120%",
            duration: 0.5,
            ease: "power3.out",
            overwrite: true
        });

    }


    // Direction = -1 → scrolling UP
    if (direction === -1) {

        gsap.to(navbar, {
            y: "0%",
            duration: 0.5,
            ease: "power3.out",
            overwrite: true
        });

    }

});


/* =========================
   HERO LOAD ANIMATION
========================= */

const heroImage = document.querySelector(".hero-image img");
const heroTitle = document.querySelector(".hero-title");
const heroEyebrow = document.querySelector(".hero-eyebrow");
const heroDescription = document.querySelector(".hero-description");
const heroBottom = document.querySelector(".hero-bottom");


/* =========================
   PAGE LOADER
========================= */

const loader = document.querySelector(".loader");
const loaderPercent = document.querySelector(".loader-percent");
const loaderProgress = document.querySelector(".loader-progress");


const loaderProgressObject = {
    value: 0
};


const loaderTimeline = gsap.timeline();


loaderTimeline.to(loaderProgressObject, {

    value: 100,

    duration: 2.2,

    ease: "power2.inOut",

    onUpdate: () => {

        const value = Math.floor(
            loaderProgressObject.value
        );

        loaderPercent.textContent =
            `${value.toString().padStart(2, "0")}%`;

        loaderProgress.style.width =
            `${value}%`;
    }

});


loaderTimeline.to(loader, {

    yPercent: -100,

    duration: 1.2,

    ease: "power4.inOut",

    delay: 0.2

});



/* =========================
   HERO ENTRANCE
========================= */

const heroEntrance = gsap.timeline({

    delay: 2.4,

    defaults: {
        ease: "power4.out"
    }

});


heroEntrance

    .to(heroImage, {

        scale: 1,

        duration: 2.2

    })

    .from(heroEyebrow, {

        y: 40,
        opacity: 0,

        duration: 1

    }, "-=1.5")

    .from(heroTitle, {

        y: 160,
        opacity: 0,

        duration: 1.4

    }, "-=0.9")

    .from(heroDescription, {

        y: 30,
        opacity: 0,

        duration: 0.8

    }, "-=0.8")

    .from(heroBottom, {

        y: 20,
        opacity: 0,

        duration: 0.7

    }, "-=0.4");


    /* =========================
   CUSTOM CURSOR
========================= */

const cursor = document.querySelector(".cursor");

let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;


window.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

});


/* Smooth cursor movement */

gsap.ticker.add(() => {

    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;

    gsap.set(cursor, {
        x: cursorX,
        y: cursorY
    });

});


/* Image interactions */

const interactiveImages =
    document.querySelectorAll(
        ".work-image, .featured-image, .gallery-image, .about-image"
    );


interactiveImages.forEach((image) => {

    image.addEventListener("mouseenter", () => {

        cursor.classList.add("active");

    });


    image.addEventListener("mouseleave", () => {

        cursor.classList.remove("active");

    });

});

/* =========================
   HERO SCROLL
========================= */

const heroScroll = gsap.timeline({
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.2
    }
});


heroScroll
    .to(heroImage, {
        scale: 1.25,
        ease: "none"
    }, 0)

    .to(heroTitle, {
        y: -180,
        ease: "none"
    }, 0)

    .to(heroEyebrow, {
        y: -100,
        opacity: 0,
        ease: "none"
    }, 0)

    .to(heroDescription, {
        y: -80,
        opacity: 0,
        ease: "none"
    }, 0)

    .to(heroBottom, {
        opacity: 0,
        ease: "none"
    }, 0);


/* =========================
   INTRO TEXT
========================= */

gsap.from(".intro h2", {
    y: 120,
    opacity: 0,

    scrollTrigger: {
        trigger: ".intro",
        start: "top 75%",
        end: "top 30%",
        scrub: 1
    }
});

/* =========================
   SELECTED WORK
========================= */

const workItems = document.querySelectorAll(".work-item");


workItems.forEach((item) => {

    const image = item.querySelector(".work-image img");
    const info = item.querySelector(".work-info");
    const meta = item.querySelector(".work-meta");


    /* Image parallax */

    gsap.fromTo(
        image,

        {
            y: 80,
            scale: 1.15
        },

        {
            y: -80,
            scale: 1,

            ease: "none",

            scrollTrigger: {
                trigger: item,

                start: "top bottom",
                end: "bottom top",

                scrub: 1.5
            }
        }
    );


    /* Project information reveal */

    gsap.from(info, {

        y: 80,
        opacity: 0,

        scrollTrigger: {
            trigger: item,

            start: "top 70%",
            end: "top 35%",

            scrub: 1
        }
    });


    /* Meta reveal */

    gsap.from(meta, {

        opacity: 0,
        y: 20,

        scrollTrigger: {
            trigger: item,

            start: "top 80%",
            end: "top 55%",

            scrub: 1
        }
    });

});


/* =========================
   FEATURED PROJECT
========================= */

const featured = document.querySelector(".featured-project");

const featuredImage =
    document.querySelector(".featured-image img");

const featuredTitle =
    document.querySelector(".featured-content h2");

const featuredLabel =
    document.querySelector(".featured-label");

const featuredBottom =
    document.querySelector(".featured-bottom");


const featuredTimeline = gsap.timeline({

    scrollTrigger: {

        trigger: featured,

        start: "top top",

        end: "+=1800",

        scrub: 1,

        pin: true,

        anticipatePin: 1
    }

});


featuredTimeline

    /* Image expands */

    .to(featuredImage, {

        scale: 1,

        duration: 2,

        ease: "none"

    })


    /* Image moves */

    .to(featuredImage, {

        y: "-10%",

        duration: 2,

        ease: "none"

    }, 0)


    /* Title movement */

    .to(featuredTitle, {

        scale: 0.55,

        y: "-30vh",

        duration: 2,

        ease: "none"

    }, 0)


    /* Label */

    .to(featuredLabel, {

        y: -50,

        opacity: 0,

        duration: 1

    }, 0)


    /* Bottom content */

    .to(featuredBottom, {

        y: 100,

        opacity: 0,

        duration: 1

    }, 1.2);

    /* =========================
   EDITORIAL GALLERY
========================= */

const galleryItems =
    document.querySelectorAll(".gallery-item");


galleryItems.forEach((item, index) => {

    const image =
        item.querySelector(".gallery-image img");

    const label =
        item.querySelector("span");


    /* Different parallax speed */

    const movement =
        index % 2 === 0 ? -120 : 120;


    gsap.fromTo(
        image,

        {
            y: 100,
            scale: 1.15
        },

        {
            y: movement,
            scale: 1,

            ease: "none",

            scrollTrigger: {

                trigger: item,

                start: "top bottom",
                end: "bottom top",

                scrub: 1.5
            }
        }
    );


    /* Label reveal */

    gsap.from(label, {

        y: 20,
        opacity: 0,

        scrollTrigger: {

            trigger: item,

            start: "top 80%",
            end: "top 60%",

            scrub: 1
        }
    });

});


/* Gallery title */

gsap.from(".gallery-header h2", {

    y: 120,
    opacity: 0,

    scrollTrigger: {

        trigger: ".editorial-gallery",

        start: "top 75%",
        end: "top 30%",

        scrub: 1
    }

});

/* =========================
   IMAGE HOVER
========================= */

const hoverImages = document.querySelectorAll(
    ".work-image img, .gallery-image img, .featured-image img, .about-image img"
);


hoverImages.forEach((image) => {

    image.addEventListener("mouseenter", () => {

        gsap.to(image, {
            scale: 1.08,
            duration: 1.2,
            ease: "power3.out"
        });

    });


    image.addEventListener("mouseleave", () => {

        gsap.to(image, {
            scale: 1,
            duration: 1.2,
            ease: "power3.out"
        });

    });

});

/* =========================
   ABOUT
========================= */

const about = document.querySelector(".about");

const aboutTitle =
    document.querySelector(".about-title h2");

const aboutImage =
    document.querySelector(".about-image img");

const aboutCopy =
    document.querySelector(".about-copy");


/* Title reveal */

gsap.from(aboutTitle, {

    y: 180,

    opacity: 0,

    scrollTrigger: {

        trigger: about,

        start: "top 75%",
        end: "top 30%",

        scrub: 1
    }

});


/* Portrait parallax */

gsap.fromTo(

    aboutImage,

    {
        y: 100,
        scale: 1.15
    },

    {
        y: -100,
        scale: 1,

        ease: "none",

        scrollTrigger: {

            trigger: ".about-main",

            start: "top bottom",
            end: "bottom top",

            scrub: 1.5
        }

    }

);


/* Copy reveal */

gsap.from(aboutCopy, {

    y: 100,

    opacity: 0,

    scrollTrigger: {

        trigger: aboutCopy,

        start: "top 80%",
        end: "top 45%",

        scrub: 1
    }

});


/* =========================
   MARQUEE
========================= */

gsap.to(".marquee-track", {

    xPercent: -30,

    ease: "none",

    scrollTrigger: {

        trigger: ".about-marquee",

        start: "top bottom",
        end: "bottom top",

        scrub: 1

    }

});

/* =========================
   CONTACT
========================= */

const contact = document.querySelector(".contact");

const contactTitle =
    document.querySelector(".contact-content h2");

const contactEmail =
    document.querySelector(".contact-email");


gsap.from(contactTitle, {

    y: 180,

    opacity: 0,

    scrollTrigger: {

        trigger: contact,

        start: "top 75%",
        end: "top 30%",

        scrub: 1
    }

});


gsap.from(contactEmail, {

    y: 40,

    opacity: 0,

    scrollTrigger: {

        trigger: contactEmail,

        start: "top 85%",
        end: "top 60%",

        scrub: 1
    }

});


/* =========================
   BACK TO TOP
========================= */

const backToTop =
    document.querySelector(".footer-bottom span:last-child");


backToTop.addEventListener("click", () => {

    lenis.scrollTo(0, {
        duration: 2
    });

});

/* =========================
   MAGNETIC ELEMENTS
========================= */

const magneticElements =
    document.querySelectorAll(".magnetic");


magneticElements.forEach((element) => {

    element.addEventListener("mousemove", (event) => {

        const rect =
            element.getBoundingClientRect();

        const x =
            event.clientX - rect.left - rect.width / 2;

        const y =
            event.clientY - rect.top - rect.height / 2;


        gsap.to(element, {

            x: x * 0.25,
            y: y * 0.25,

            duration: 0.4,

            ease: "power3.out"

        });

    });


    element.addEventListener("mouseleave", () => {

        gsap.to(element, {

            x: 0,
            y: 0,

            duration: 0.7,

            ease: "elastic.out(1, 0.4)"

        });

    });

});

/* =====================================================
   NOCTURNE MENU
===================================================== */

const menuButton = document.querySelector(".menu-btn");

const menuScreen = document.querySelector(".menu-screen");

const menuClose = document.querySelector(".menu-close");

const menuNavigation =
    document.querySelectorAll(".menu-navigation a");


/* -----------------------------------------------------
   CHECK ELEMENTS
----------------------------------------------------- */

if (
    menuButton &&
    menuScreen &&
    menuClose
) {


    /* -------------------------------------------------
       OPEN MENU
    ------------------------------------------------- */

    menuButton.addEventListener("click", () => {

        gsap.killTweensOf(menuScreen);


        gsap.set(menuScreen, {

            opacity: 1,

            visibility: "visible",

            pointerEvents: "auto"

        });


        gsap.fromTo(
            menuScreen,
            {
                clipPath: "inset(100% 0% 0% 0%)"
            },
            {
                clipPath: "inset(0% 0% 0% 0%)",

                duration: 0.8,

                ease: "power4.inOut"
            }
        );


        gsap.fromTo(
            ".menu-navigation a",
            {
                y: 70,

                opacity: 0
            },
            {
                y: 0,

                opacity: 1,

                duration: 0.8,

                stagger: 0.08,

                ease: "power4.out",

                delay: 0.25
            }
        );


        gsap.fromTo(
            ".menu-screen-top, .menu-screen-bottom",
            {
                opacity: 0
            },
            {
                opacity: 1,

                duration: 0.6,

                ease: "power2.out",

                delay: 0.35
            }
        );

    });


    /* -------------------------------------------------
       CLOSE MENU
    ------------------------------------------------- */

    menuClose.addEventListener("click", () => {


        gsap.to(
            ".menu-navigation a",
            {
                y: -30,

                opacity: 0,

                duration: 0.3,

                stagger: 0.03,

                ease: "power2.in"
            }
        );


        gsap.to(
            menuScreen,
            {
                clipPath: "inset(0% 0% 100% 0%)",

                duration: 0.7,

                delay: 0.1,

                ease: "power4.inOut",

                onComplete: () => {

                    gsap.set(menuScreen, {

                        opacity: 0,

                        visibility: "hidden",

                        pointerEvents: "none"

                    });

                }

            }
        );

    });


    /* -------------------------------------------------
       MENU LINKS
    ------------------------------------------------- */

    menuNavigation.forEach((link) => {

        link.addEventListener("click", () => {

            gsap.to(
                menuScreen,
                {
                    clipPath:
                        "inset(0% 0% 100% 0%)",

                    duration: 0.7,

                    ease: "power4.inOut",

                    onComplete: () => {

                        gsap.set(menuScreen, {

                            opacity: 0,

                            visibility: "hidden",

                            pointerEvents: "none"

                        });

                    }

                }
            );

        });

    });


    /* -------------------------------------------------
       ESC KEY
    ------------------------------------------------- */

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            menuScreen.style.visibility === "visible"
        ) {

            menuClose.click();

        }

    });

}