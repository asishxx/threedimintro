
import * as THREE from 'three';

// ======================================
// ASISHVERSE 3D - THREE.JS ENGINE
// ======================================

// Container
const container = document.getElementById("three-container");

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.z = 7;

// Renderer - optimized for low-end PCs
const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: false,
    powerPreference: "low-power"
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.25)
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setClearColor(0x000000, 0);

container.appendChild(renderer.domElement);

// ======================================
// LIGHTING
// ======================================

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);

scene.add(ambientLight);

const purpleLight = new THREE.PointLight(
    0xa855f7,
    30,
    15
);

purpleLight.position.set(3, 2, 3);
scene.add(purpleLight);

const blueLight = new THREE.PointLight(
    0x00d9ff,
    20,
    15
);

blueLight.position.set(-3, -2, 2);
scene.add(blueLight);

// ======================================
// MAIN 3D OBJECT
// ======================================

const mainObject = new THREE.Group();

scene.add(mainObject);

// Main geometry
const geometry = new THREE.TorusKnotGeometry(
    1,
    0.28,
    100,
    12,
    2,
    3
);

// Main material
const material = new THREE.MeshStandardMaterial({
    color: 0x8b5cf6,
    metalness: 0.65,
    roughness: 0.25,
    emissive: 0x581c87,
    emissiveIntensity: 0.8
});

const knot = new THREE.Mesh(
    geometry,
    material
);

mainObject.add(knot);

// Outer wireframe
const wireMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d9ff,
    wireframe: true,
    transparent: true,
    opacity: 0.18
});

const outerKnot = new THREE.Mesh(
    geometry,
    wireMaterial
);

outerKnot.scale.setScalar(1.035);

mainObject.add(outerKnot);

// ======================================
// ORBITING RINGS
// ======================================

const ringGeometry = new THREE.TorusGeometry(
    1.8,
    0.012,
    6,
    80
);

const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d9ff,
    transparent: true,
    opacity: 0.55
});

const ring1 = new THREE.Mesh(
    ringGeometry,
    ringMaterial
);

ring1.rotation.x = Math.PI / 2.5;

mainObject.add(ring1);

const ring2 = new THREE.Mesh(
    ringGeometry,
    new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.45
    })
);

ring2.rotation.y = Math.PI / 2.5;
ring2.scale.setScalar(1.15);

mainObject.add(ring2);

// ======================================
// COSMIC PARTICLES
// ======================================

const particleCount = 550;

const particlePositions = new Float32Array(
    particleCount * 3
);

for (let i = 0; i < particleCount; i++) {

    particlePositions[i * 3] =
        (Math.random() - 0.5) * 25;

    particlePositions[i * 3 + 1] =
        (Math.random() - 0.5) * 16;

    particlePositions[i * 3 + 2] =
        (Math.random() - 0.5) * 12;

}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
        particlePositions,
        3
    )
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0xaaaaff,
    size: 0.025,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
});

const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
);

scene.add(particles);

// ======================================
// RESPONSIVE POSITIONING
// ======================================

function updateLayout() {

    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

    if (width > 768) {

        mainObject.position.set(2.5, 0, 0);
        mainObject.scale.setScalar(1.3);

    } else {

        mainObject.position.set(0.4, -1.5, 0);
        mainObject.scale.setScalar(0.8);

    }
}

updateLayout();

window.addEventListener("resize", updateLayout);

// ======================================
// MOUSE INTERACTION
// ======================================

let mouseX = 0;
let mouseY = 0;

window.addEventListener("pointermove", (event) => {

    mouseX = (event.clientX / window.innerWidth) * 2 - 1;

    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

});

// ======================================
// ANIMATION ENGINE
// ======================================

const clock = new THREE.Clock();

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let animationFrame;
let isVisible = true;

function animate() {

    animationFrame = requestAnimationFrame(animate);

    if (!isVisible) return;

    const elapsed = clock.getElapsedTime();

    if (!reducedMotion) {

        // Main object rotation
        mainObject.rotation.y = elapsed * 0.18 + mouseX * 0.12;

        mainObject.rotation.x =
            Math.sin(elapsed * 0.35) * 0.12 + mouseY * 0.08;

        // Floating movement without position drift
        const baseY = window.innerWidth > 768 ? 0 : -1.5;

        mainObject.position.y =
            baseY + Math.sin(elapsed * 0.7) * 0.12;

        // Orbiting rings
        ring1.rotation.z += 0.002;
        ring2.rotation.x += 0.002;

        // Particle movement
        particles.rotation.y += 0.00015;
        particles.rotation.x += 0.00005;

        // Mouse-responsive movement
        mainObject.rotation.y +=
            (mouseX * 0.12 - mainObject.rotation.y * 0.02) * 0.015;

    }

    renderer.render(scene, camera);

}

// Pause rendering when the tab is hidden
document.addEventListener("visibilitychange", () => {

    isVisible = !document.hidden;

    if (!isVisible && animationFrame) {
        cancelAnimationFrame(animationFrame);
    }

    if (isVisible) {
        animate();
    }

});

// Start engine
animate();

console.log("ASISHVERSE 3D ENGINE INITIALIZED");


// ======================================
// PHASE 4 - TYPING TEXT
// ======================================

const typingElement = document.getElementById("typing-text");

const roles = [
    "COMMERCE STUDENT",
    "WEB DEVELOPER",
    "PYTHON PROGRAMMER",
    "HDCA GRADUATE",
    "TABLA PLAYER",
    "MARTIAL ARTS ENTHUSIAST",
    "CREATIVE EXPLORER"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingElement.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1300);
            return;
        }

    } else {

        typingElement.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

    }

    setTimeout(typeEffect, deleting ? 45 : 85);
}

if (!window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches) {
    typeEffect();
} else if (typingElement) {
    typingElement.textContent = roles[0];
}

// ======================================
// MOBILE NAVIGATION
// ======================================

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuButton.textContent = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", String(isOpen));

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


/* =====================================
   PHASE 5 - 3D SKILL INTERACTIONS
===================================== */

// 3D Mouse Tilt

const skillCards = document.querySelectorAll(".skill-card");

const isMobile = window.matchMedia(
    "(max-width: 768px)"
).matches;

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!isMobile && !prefersReducedMotion) {

    skillCards.forEach(card => {

        card.addEventListener("pointermove", (event) => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -7;

            const rotateY =
                ((x - centerX) / centerX) * 7;

            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;

        });

        card.addEventListener("pointerleave", () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        });

    });

}

// =====================================
// SCROLL REVEAL
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {

    revealElements.forEach(element => {
        element.classList.add("show");
    });

} else {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

}

console.log("ASISHVERSE SKILLS UNIVERSE ACTIVATED");



/* =====================================
   PHASE 7 - HOBBY CARD INTERACTION
===================================== */

const hobbyCards = document.querySelectorAll(".hobby-card");

const hobbyMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const hobbyMobile = window.matchMedia(
    "(max-width: 768px)"
).matches;

if (!hobbyMobile && !hobbyMotion) {

    hobbyCards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -5;

            const rotateY =
                ((x - centerX) / centerX) * 5;

            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;

        });

        card.addEventListener("pointerleave", () => {

            card.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg)";

        });

    });

}

console.log("ASISHVERSE HOBBY UNIVERSE ACTIVATED");




/* =====================================
   DYNAMIC COPYRIGHT YEAR
===================================== */

const copyrightYear = document.getElementById("copyright-year");

if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}


/* =====================================
   PHASE 9 - SCROLL INTERACTION
===================================== */

const scrollProgress =
    window.scrollY / Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
    );

// Rotate the 3D object according to page scrolling
if (mainObject) {
    mainObject.rotation.z =
        scrollProgress * Math.PI * 1.5;
}


/* =====================================
   PHASE 9 - SCROLL PROGRESS
===================================== */

const progressBar = document.getElementById("scroll-progress");

let scrollTicking = false;

window.addEventListener("scroll", () => {

    if (scrollTicking) return;

    scrollTicking = true;

    requestAnimationFrame(() => {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }

        scrollTicking = false;
    });

}, { passive: true });



/* =====================================
   PHASE 9 - BACK TO TOP
===================================== */

const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    window.addEventListener("scroll", () => {
        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );
    }, { passive: true });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =====================================
   PHASE 10 - LOADING SCREEN CONTROL
===================================== */

const loadingScreen = document.getElementById("loading-screen");

function hideLoadingScreen() {
    if (loadingScreen) {
        loadingScreen.classList.add("loaded");
    }
}

if (document.readyState === "complete") {
    hideLoadingScreen();
} else {
    window.addEventListener("load", hideLoadingScreen, {
        once: true
    });
}

