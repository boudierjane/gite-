
/* =====================================================
   MON GÎTE - SCRIPT PRINCIPAL
===================================================== */


/* =====================================================
   1. OUTILS POUR LES DATES
===================================================== */

function getLocalDate() {
    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    );

    return localDate.toISOString().split("T")[0];
}


/* =====================================================
   2. RECHERCHE DEPUIS LA PAGE D'ACCUEIL
===================================================== */

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    const arrival = document.getElementById("arrival");
    const departure = document.getElementById("departure");

    if (arrival && departure) {

        arrival.min = getLocalDate();
        departure.min = getLocalDate();

        arrival.addEventListener("change", function() {

            departure.min = arrival.value;

            if (departure.value && departure.value <= arrival.value) {
                departure.value = "";
            }

        });

    }

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const arrivalValue = arrival.value;
        const departureValue = departure.value;
        const guests = document.getElementById("guests").value;

        if (!arrivalValue || !departureValue) {
            alert("Veuillez sélectionner vos dates d'arrivée et de départ.");
            return;
        }

        if (departureValue <= arrivalValue) {
            alert("La date de départ doit être après la date d'arrivée.");
            return;
        }

        const params = new URLSearchParams();

        params.set("arrivee", arrivalValue);
        params.set("depart", departureValue);
        params.set("voyageurs", guests);

        window.location.href =
            "reservation.html?" + params.toString();

    });

}


/* =====================================================
   3. PRÉREMPLIR LA PAGE DE RÉSERVATION
===================================================== */

const reservationArrival = document.getElementById("arrival");
const reservationDeparture = document.getElementById("departure");
const reservationGuests = document.getElementById("guests");

if (reservationArrival && reservationDeparture) {

    reservationArrival.min = getLocalDate();
    reservationDeparture.min = getLocalDate();

    const params = new URLSearchParams(window.location.search);

    const arrivalParam = params.get("arrivee");
    const departureParam = params.get("depart");
    const guestsParam = params.get("voyageurs");

    if (
        arrivalParam &&
        arrivalParam >= getLocalDate()
    ) {
        reservationArrival.value = arrivalParam;
        reservationDeparture.min = arrivalParam;
    }

    if (
        departureParam &&
        (!arrivalParam || departureParam > arrivalParam)
    ) {
        reservationDeparture.value = departureParam;
    }

    if (reservationGuests && guestsParam) {

        const optionExists = Array.from(
            reservationGuests.options
        ).some(option => option.value === guestsParam);

        if (optionExists) {
            reservationGuests.value = guestsParam;
        }

    }

    reservationArrival.addEventListener("change", function() {

        reservationDeparture.min = reservationArrival.value;

        if (
            reservationDeparture.value &&
            reservationDeparture.value <= reservationArrival.value
        ) {
            reservationDeparture.value = "";
        }

    });

}


/* =====================================================
   4. FORMULAIRE DE RÉSERVATION
===================================================== */

const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {

    const reservationMessage =
        document.getElementById("reservationMessage");

    reservationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const arrival = document.getElementById("arrival").value;
        const departure = document.getElementById("departure").value;

        if (!arrival || !departure) {

            reservationMessage.textContent =
                "Veuillez sélectionner les dates de votre séjour.";

            return;

        }

        if (departure <= arrival) {

            reservationMessage.textContent =
                "La date de départ doit être après la date d'arrivée.";

            return;

        }

        const nights = Math.round(
            (new Date(departure + "T00:00:00") -
            new Date(arrival + "T00:00:00")) /
            (1000 * 60 * 60 * 24)
        );

        reservationMessage.textContent =
            "Votre formulaire est correctement rempli pour " +
            nights +
            " nuit(s). L'envoi réel à la propriétaire reste à connecter.";

    });

}


/* =====================================================
   5. FORMULAIRE DE CONNEXION
===================================================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    const loginMessage = document.getElementById("loginMessage");

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        loginMessage.textContent =
            "La connexion réelle n'est pas encore activée.";

    });

}


/* =====================================================
   6. FORMULAIRE D'INSCRIPTION
===================================================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const registerMessage =
        document.getElementById("registerMessage");

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password.length < 8) {

            registerMessage.textContent =
                "Le mot de passe doit contenir au moins 8 caractères.";

            return;

        }

        if (password !== confirmPassword) {

            registerMessage.textContent =
                "Les mots de passe ne correspondent pas.";

            return;

        }

        registerMessage.textContent =
            "Les informations sont vérifiées. La création réelle du compte reste à connecter.";

    });

}


/* =====================================================
   7. FORMULAIRE D'AVIS
===================================================== */

const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {

    const reviewMessage =
        document.getElementById("reviewMessage");

    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const comment =
            document.getElementById("reviewText").value.trim();

        if (comment.length < 10) {

            reviewMessage.textContent =
                "Votre commentaire doit contenir au moins 10 caractères.";

            return;

        }

        reviewMessage.textContent =
            "Merci pour votre avis ! Il n'est pas encore enregistré ni publié.";

    });

}


/* =====================================================
   8. FORMULAIRE DE CONTACT
===================================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const contactResult =
        document.getElementById("contactResult");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        contactResult.textContent =
            "Votre message est prêt, mais le système d'envoi n'est pas encore connecté.";

    });

}


/* =====================================================
   9. ESPACE ADMINISTRATEUR
===================================================== */

const blockDatesBtn =
    document.getElementById("blockDatesBtn");

if (blockDatesBtn) {

    const blockedStart =
        document.getElementById("blockedStart");

    const blockedEnd =
        document.getElementById("blockedEnd");

    const adminMessage =
        document.getElementById("adminMessage");

    blockedStart.min = getLocalDate();
    blockedEnd.min = getLocalDate();

    blockedStart.addEventListener("change", function() {

        blockedEnd.min = blockedStart.value;

    });

    blockDatesBtn.addEventListener("click", function() {

        if (!blockedStart.value || !blockedEnd.value) {

            adminMessage.textContent =
                "Veuillez sélectionner les deux dates.";

            return;

        }

        if (blockedEnd.value <= blockedStart.value) {

            adminMessage.textContent =
                "La date de fin doit être après la date de début.";

            return;

        }

        adminMessage.textContent =
            "Les dates sont vérifiées, mais le calendrier réel n'est pas encore connecté.";

    });

}
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const searchForm = document.getElementById("searchForm");

    const arrival = document.getElementById("arrival");
    const departure = document.getElementById("departure");

    const guests = document.getElementById("guests");

    const bookingArrival = document.getElementById("bookingArrival");
    const bookingDeparture = document.getElementById("bookingDeparture");
    const bookingGuests = document.getElementById("bookingGuests");

    const calculateBtn = document.getElementById("calculateBtn");
    const bookingResult = document.getElementById("bookingResult");

    const customerForm = document.getElementById("customerForm");

    const today = new Date().toISOString().split("T")[0];

    /* Dates minimales */

    if (arrival) arrival.min = today;
    if (bookingArrival) bookingArrival.min = today;

    if (departure) departure.min = today;
    if (bookingDeparture) bookingDeparture.min = today;

    /* Synchronisation des dates */

    if (arrival && departure) {
        arrival.addEventListener("change", function () {
            departure.min = arrival.value;

            if (departure.value && departure.value <= arrival.value) {
                departure.value = "";
            }
        });
    }

    if (bookingArrival && bookingDeparture) {
        bookingArrival.addEventListener("change", function () {
            bookingDeparture.min = bookingArrival.value;

            if (bookingDeparture.value &&
                bookingDeparture.value <= bookingArrival.value) {
                bookingDeparture.value = "";
            }
        });
    }

    /* Recherche */

    if (searchForm) {
        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!isValidStay(arrival.value, departure.value)) {
                alert("Veuillez choisir des dates valides.");
                return;
            }

            if (bookingArrival) bookingArrival.value = arrival.value;
            if (bookingDeparture) bookingDeparture.value = departure.value;
            if (bookingGuests && guests) {
                bookingGuests.value = guests.value;
            }

            window.location.href = "reservation.html";
        });
    }

    /* =================================================
       3. CALCUL DU SÉJOUR
    ================================================= */

    if (calculateBtn && bookingResult) {
        calculateBtn.addEventListener("click", function () {

            const start = bookingArrival?.value;
            const end = bookingDeparture?.value;
            const numberOfGuests = bookingGuests?.value || "2";

            if (!isValidStay(start, end)) {
                bookingResult.textContent =
                    "Veuillez sélectionner une date d'arrivée et une date de départ valides.";

                if (customerForm) {
                    customerForm.classList.add("hidden");
                }

                return;
            }

            const nights = getNights(start, end);

            bookingResult.textContent =
                "Votre séjour : " +
                formatDate(start) +
                " au " +
                formatDate(end) +
                " — " +
                nights +
                " nuit(s), pour " +
                numberOfGuests +
                " voyageur(s). Le tarif sera communiqué par la propriétaire.";

            if (customerForm) {
                customerForm.classList.remove("hidden");
            }
        });
    }

    /* =================================================
       4. DEMANDE DE RÉSERVATION DE DÉMONSTRATION
    ================================================= */

    if (customerForm) {
        customerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("customerName")?.value;
            const email = document.getElementById("customerEmail")?.value;
            const phone = document.getElementById("customerPhone")?.value;

            if (!name || !email || !phone) {
                alert("Veuillez remplir tous les champs.");
                return;
            }

            bookingResult.textContent =
                "Votre formulaire est prêt. Aucune demande réelle n'a été envoyée : le système de réservation doit encore être connecté.";

            customerForm.reset();
        });
    }

    /* =================================================
       5. MENU ET LIENS
    ================================================= */

    document.querySelectorAll('a[href="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            window.location.href = "index.html";
        });
    });

});
