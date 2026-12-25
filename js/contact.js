
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("contactName").value.trim();
            const email = document.getElementById("contactEmail").value.trim();
            const subject = document.getElementById("contactSubject").value.trim();
            const message = document.getElementById("contactMessage").value.trim();

            if (!name || !email || !subject || !message) {
                showMessage("Please fill in all fields.", "error");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                showMessage("Please enter a valid email address.", "error");
                return;
            }

            if (message.length < 10) {
                showMessage("Message must contain at least 10 characters.", "error");
                return;
            }

            showMessage(
                "Thank you, " + name + "! Your form has been validated successfully.",
                "success"
            );

            contactForm.reset();
        });

        function showMessage(message, type) {

            if (!formMessage) return;

            formMessage.textContent = message;

            formMessage.style.color =
                type === "success" ? "#198754" : "#dc3545";

            formMessage.style.opacity = "1";
            formMessage.style.transform = "translateY(0)";
        }

        const formInputs = contactForm.querySelectorAll("input, textarea");

        formInputs.forEach(function (input) {

            input.addEventListener("focus", function () {
                input.parentElement.classList.add("input-focused");
            });

            input.addEventListener("blur", function () {
                input.parentElement.classList.remove("input-focused");
            });

        });
    }

    const locationButton = document.getElementById("getLocation");
    const visitorLocation = document.getElementById("visitorLocation");
    const locationMap = document.getElementById("locationMap");

    if (locationButton && visitorLocation) {

        locationButton.addEventListener("click", function () {

            if (!window.isSecureContext) {
                visitorLocation.textContent =
                    "Location requires HTTPS or localhost. Open this site through localhost to use location.";
                return;
            }

            if (!navigator.geolocation) {

                visitorLocation.textContent =
                    "Your browser does not support location.";

                return;
            }

            visitorLocation.textContent = "Detecting your location...";

            locationButton.disabled = true;

            locationButton.innerHTML =
                '<i class="bi bi-hourglass-split"></i> Detecting...';

            if (locationMap) {
                locationMap.innerHTML =
                    "<p>Loading your map...</p>";
            }

            navigator.geolocation.getCurrentPosition(

                function (position) {

                    const rawLatitude = position.coords.latitude;
                    const rawLongitude = position.coords.longitude;
                    const latitude = rawLatitude.toFixed(4);
                    const longitude = rawLongitude.toFixed(4);

                    const locationLookup = window.MarieCurieLocation;
                    if (locationLookup && locationLookup.reverseGeocode) {
                        visitorLocation.textContent = "Coordinates detected. Looking up city and country...";
                        locationLookup.reverseGeocode(rawLatitude, rawLongitude)
                            .then(function(place) {
                                visitorLocation.textContent = place;
                            })
                            .catch(function(error) {
                                console.warn("The contact-page city and country lookup failed.", error);
                                visitorLocation.textContent =
                                    "Location detected, but the city and country lookup is temporarily unavailable.";
                            });
                    } else {
                        visitorLocation.textContent =
                            "Location detected, but city and country lookup is unavailable.";
                    }

                    if (locationMap) {

                        locationMap.innerHTML = `
                            <iframe
                                src="https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed"
                                width="100%"
                                height="100%"
                                style="border:0;"
                                loading="lazy"
                                allowfullscreen>
                            </iframe>
                        `;
                    }

                    locationButton.disabled = false;

                    locationButton.innerHTML =
                        '<i class="bi bi-check-circle"></i> Location Detected';

                },

                function (error) {

                    if (error.code === 1) {

                        visitorLocation.textContent =
                            "Location access is blocked. Allow it in Chrome site settings and enable Windows Location services.";

                    } else if (error.code === 2) {

                        visitorLocation.textContent =
                            "Location is unavailable. Check Windows Location services and try again.";

                    } else if (error.code === 3) {

                        visitorLocation.textContent =
                            "Location request timed out. Check your connection and location settings, then try again.";

                    } else {

                        visitorLocation.textContent =
                            "Unable to detect location.";

                    }

                    if (locationMap) {
                        locationMap.innerHTML =
                            "<p>Map could not be loaded. Please try again.</p>";
                    }

                    locationButton.disabled = false;

                    locationButton.innerHTML =
                        '<i class="bi bi-crosshair"></i> Detect My Location';

                },

                {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 0
                }

            );

        });

    }

});


