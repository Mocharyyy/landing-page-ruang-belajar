// ======================
// FORM WHATSAPP
// ======================

const waForm = document.getElementById("waForm");

if (waForm) {

    waForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const nama = document.getElementById("nama").value;
        const program = document.getElementById("program").value;
        const jenjang = document.getElementById("jenjang").value;
        const wa = document.getElementById("wa").value;

        const pesan = `Halo Admin Ruang Belajar

Saya ingin mendaftar bimbel.

Nama : ${nama}
Program : ${program}
Jenjang : ${jenjang}
No WA : ${wa}`;

        const url =
            `https://wa.me/6287788167233?text=${encodeURIComponent(pesan)}`;

        window.open(url, "_blank");

    });

}

// ======================
// DROPDOWN MENU
// ======================

const layananBtn = document.getElementById("layananBtn");
const layananMenu = document.getElementById("layananMenu");

const aboutBtn = document.getElementById("aboutBtn");
const aboutMenu = document.getElementById("aboutMenu");

if (layananBtn) {

    layananBtn.addEventListener("click", function (e) {

        e.stopPropagation();

        layananMenu?.classList.toggle("hidden");
        aboutMenu?.classList.add("hidden");

    });

}

if (aboutBtn) {

    aboutBtn.addEventListener("click", function (e) {

        e.stopPropagation();

        aboutMenu?.classList.toggle("hidden");
        layananMenu?.classList.add("hidden");

    });

}

document.addEventListener("click", function () {

    layananMenu?.classList.add("hidden");
    aboutMenu?.classList.add("hidden");

});

// ======================
// MOBILE MENU
// ======================

const mobileBtn = document.getElementById("mobileBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (mobileBtn && mobileMenu) {

    mobileBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

        mobileBtn.textContent =
            mobileMenu.classList.contains("hidden")
                ? "☰"
                : "✕";

    });

}

// ======================
// DARK MODE
// ======================

const darkToggle = document.getElementById("darkToggle");
const darkToggleMobile = document.getElementById("darkToggleMobile");

function enableDarkMode() {

    document.documentElement.classList.add("dark");

    if (darkToggle) {
        darkToggle.innerHTML = "☀️";
    }

    if (darkToggleMobile) {
        darkToggleMobile.innerHTML = "☀️ Light Mode";
    }

    localStorage.setItem("theme", "dark");

}

function disableDarkMode() {

    document.documentElement.classList.remove("dark");

    if (darkToggle) {
        darkToggle.innerHTML = "🌙";
    }

    if (darkToggleMobile) {
        darkToggleMobile.innerHTML = "🌙 Dark Mode";
    }

    localStorage.setItem("theme", "light");

}

function toggleDarkMode() {

    if (
        document.documentElement.classList.contains("dark")
    ) {

        disableDarkMode();

    } else {

        enableDarkMode();

    }

}

if (darkToggle) {
    darkToggle.addEventListener("click", toggleDarkMode);
}

if (darkToggleMobile) {
    darkToggleMobile.addEventListener("click", toggleDarkMode);
}

if (localStorage.getItem("theme") === "dark") {

    enableDarkMode();

} else {

    disableDarkMode();

}

// ======================
// NAVBAR EFFECT
// ======================

const navbar = document.querySelector("nav");

if (navbar) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.classList.add(
                "shadow-xl",
                "backdrop-blur-md"
            );

        } else {

            navbar.classList.remove(
                "shadow-xl",
                "backdrop-blur-md"
            );

        }

    });

}

// ======================
// SMOOTH SCROLL
// ======================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});