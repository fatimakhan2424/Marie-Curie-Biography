(function() {
    if (window.__marieCurieSharedScriptInitialized) {
        return;
    }
    window.__marieCurieSharedScriptInitialized = true;

    // Visitor counter (counts once per browser tab session)
    const visitorCount = document.getElementById("visitorCount");
    if (visitorCount) {
        try {
            const sessionCountedKey = "marieCurieSessionCounted";
            let visits = Number(localStorage.getItem("marieCurieVisits") || 0);

            if (sessionStorage.getItem(sessionCountedKey) !== "true") {
                visits++;
                localStorage.setItem("marieCurieVisits", visits);
                sessionStorage.setItem(sessionCountedKey, "true");
            }

            visitorCount.textContent = visits;
        } catch (error) {
            console.warn("The visitor counter could not access browser storage.", error);
        }
    }

    // Live date and time
    const liveTime = document.getElementById("liveTime");
    const liveDate = document.getElementById("liveDate");
    const liveLocation = document.getElementById("liveLocation");

    function setupLiveTicker() {
        const liveTicker = document.querySelector(".live-ticker");
        const tickerContent = liveTicker && liveTicker.querySelector(".ticker-content");
        if (!tickerContent || tickerContent.parentElement.classList.contains("ticker-track")) {
            return;
        }

        const tickerTrack = document.createElement("div");
        tickerTrack.className = "ticker-track";
        tickerContent.replaceWith(tickerTrack);
        tickerTrack.appendChild(tickerContent);

        [
            ["#liveDate", "date"],
            ["#liveTime", "time"],
            ["#liveLocation", "location"]
        ].forEach(function(entry) {
            const element = tickerContent.querySelector(entry[0]);
            if (element) {
                element.dataset.tickerValue = entry[1];
            }
        });

        const duplicate = tickerContent.cloneNode(true);
        duplicate.classList.add("ticker-content-copy");
        duplicate.setAttribute("aria-hidden", "true");
        duplicate.querySelectorAll("[id]").forEach(function(element) {
            element.removeAttribute("id");
        });
        tickerTrack.appendChild(duplicate);
    }

    setupLiveTicker();

    const timeFormatter = new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
    const dateFormatter = new Intl.DateTimeFormat(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    function updateDateTime() {
        const now = new Date();

        const formattedTime = timeFormatter.format(now);
        const formattedDate = dateFormatter.format(now);
        document.querySelectorAll('[data-ticker-value="time"]').forEach(function(element) {
            element.textContent = formattedTime;
        });
        document.querySelectorAll('[data-ticker-value="date"]').forEach(function(element) {
            element.textContent = formattedDate;
        });

        if (liveTime && !document.querySelector('[data-ticker-value="time"]')) {
            liveTime.textContent = formattedTime;
        }
        if (liveDate && !document.querySelector('[data-ticker-value="date"]')) {
            liveDate.textContent = formattedDate;
        }
    }

    updateDateTime();
    if ((liveTime || liveDate) && !window.__marieCurieClockInterval) {
        window.__marieCurieClockInterval = setInterval(updateDateTime, 1000);
    }

    // Keep the live location result for page navigation in this tab.
    const locationCacheKey = "marieCurieLocationV2";
    const locationCacheTtl = 5 * 60 * 1000;
    const locatedCacheTtl = 30 * 60 * 1000;

    function readLocationCache() {
        try {
            const saved = sessionStorage.getItem(locationCacheKey);
            return saved ? JSON.parse(saved) : null;
        } catch (error) {
            console.warn("The location cache could not be read.", error);
            return null;
        }
    }

    function saveLocationCache(status, message) {
        try {
            sessionStorage.setItem(locationCacheKey, JSON.stringify({
                status: status,
                message: message,
                savedAt: Date.now()
            }));
        } catch (error) {
            console.warn("The location cache could not be saved.", error);
        }
    }

    function clearLocationCache() {
        try {
            sessionStorage.removeItem(locationCacheKey);
        } catch (error) {
            console.warn("The location cache could not be cleared.", error);
        }
    }

    function setLocationMessage(status, message, cache) {
        document.querySelectorAll('[data-ticker-value="location"]').forEach(function(element) {
            element.textContent = message;
        });
        if (liveLocation && !document.querySelector('[data-ticker-value="location"]')) {
            liveLocation.textContent = message;
        }
        if (cache) {
            saveLocationCache(status, message);
        }
    }

    function getLocationErrorMessage(error) {
        if (error.code === 1) {
            return "Location access is blocked. Allow it in Chrome site settings and enable Windows Location services.";
        }
        if (error.code === 2) {
            return "Location is unavailable. Check Windows Location services and try again.";
        }
        if (error.code === 3) {
            return "Location request timed out. Check your connection and location settings, then reload.";
        }
        return "Your location could not be determined. Check your browser and Windows location settings.";
    }

    async function reverseGeocode(latitude, longitude) {
        const url = new URL("https://api.bigdatacloud.net/data/reverse-geocode-client");
        url.searchParams.set("latitude", latitude);
        url.searchParams.set("longitude", longitude);
        url.searchParams.set("localityLanguage", "en");

        const controller = new AbortController();
        const timeoutId = setTimeout(function() {
            controller.abort();
        }, 8000);

        try {
            const response = await fetch(url.toString(), {
                signal: controller.signal
            });
            if (!response.ok) {
                throw new Error("Reverse geocoding returned HTTP " + response.status);
            }

            const place = await response.json();
            const city = place.city || place.locality;
            const country = place.countryName;

            if (city && country) {
                return city + ", " + country;
            }
            if (country) {
                return country + " (city unavailable)";
            }
            throw new Error("Reverse geocoding returned no city or country.");
        } finally {
            clearTimeout(timeoutId);
        }
    }

    window.MarieCurieLocation = {
        reverseGeocode: reverseGeocode
    };

    async function startLocationLookup() {
        if (!liveLocation) {
            return;
        }
        if (!window.isSecureContext) {
            setLocationMessage(
                "secure-context",
                "Location requires HTTPS or localhost. Open this site through localhost to use location.",
                true
            );
            return;
        }
        if (!navigator.geolocation) {
            setLocationMessage(
                "unsupported",
                "Location is not supported by this browser. The date and time ticker will continue working.",
                true
            );
            return;
        }

        let permissionStatus = null;
        if (navigator.permissions && navigator.permissions.query) {
            try {
                permissionStatus = await navigator.permissions.query({
                    name: "geolocation"
                });
            } catch (error) {
                console.warn("Geolocation permission state could not be checked.", error);
            }
        }

        let previous = readLocationCache();
        if (permissionStatus && permissionStatus.state === "denied") {
            setLocationMessage(
                "denied",
                "Location access is blocked. Allow it in Chrome site settings and enable Windows Location services, then reload.",
                true
            );
            return;
        }

        if (
            previous &&
            previous.status === "denied" &&
            permissionStatus &&
            permissionStatus.state === "granted"
        ) {
            clearLocationCache();
            previous = null;
        }

        if (previous && Date.now() - previous.savedAt < (
            previous.status === "located" ? locatedCacheTtl : locationCacheTtl
        )) {
            setLocationMessage(previous.status, previous.message, false);
            return;
        }

        clearLocationCache();
        setLocationMessage("pending", "Checking location permission...", false);

        if (permissionStatus) {
            const handlePermissionChange = function() {
                if (permissionStatus.state !== "denied") {
                    return;
                }
                setLocationMessage(
                    "denied",
                    "Location access is blocked. Allow it in Chrome site settings and enable Windows Location services, then reload.",
                    true
                );
            };
            if (permissionStatus.addEventListener) {
                permissionStatus.addEventListener("change", handlePermissionChange);
            } else {
                permissionStatus.onchange = handlePermissionChange;
            }
        }

        try {
            navigator.geolocation.getCurrentPosition(
                async function(position) {
                    const latitude = position.coords.latitude;
                    const longitude = position.coords.longitude;
                    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
                        setLocationMessage(
                            "unavailable",
                            "Your browser returned an invalid location. Try again after checking location settings.",
                            true
                        );
                        return;
                    }

                    setLocationMessage(
                        "geocoding",
                        "Location detected. Looking up city and country...",
                        false
                    );
                    try {
                        const place = await reverseGeocode(latitude, longitude);
                        setLocationMessage("located", place, true);
                    } catch (error) {
                        console.warn("The city and country lookup failed.", error);
                        setLocationMessage(
                            "geocoding-failed",
                            "Location was detected, but the city and country lookup is temporarily unavailable.",
                            true
                        );
                    }
                },
                function(error) {
                    const message = getLocationErrorMessage(error);
                    setLocationMessage(
                        error.code === 1 ? "denied" : error.code === 3 ? "timeout" : "unavailable",
                        message,
                        true
                    );
                },
                {
                    enableHighAccuracy: false,
                    maximumAge: 600000,
                    timeout: 15000
                }
            );
        } catch (error) {
            console.error("The browser could not start location detection.", error);
            setLocationMessage(
                "unavailable",
                "Location detection could not start. Check your browser and Windows location settings.",
                true
            );
        }
    }

    if (liveLocation) {
        try {
            sessionStorage.removeItem("marieCurieLocationStatus");
        } catch (error) {
            console.warn("The previous location status could not be cleared.", error);
        }
        startLocationLookup();
    }

    // Fade-in animation on scroll
    const animatedCards = document.querySelectorAll(".fact-card, .legacy-card");
    animatedCards.forEach(function(card) {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "opacity 500ms ease, transform 500ms ease";
    });

    function revealCards() {
        const windowBottom = window.scrollY + window.innerHeight;
        animatedCards.forEach(function(card) {
            if (card.style.opacity === "1") {
                return;
            }
            const top = card.getBoundingClientRect().top + window.scrollY;
            if (windowBottom > top + 50) {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }
        });
    }

    revealCards();
    window.addEventListener("scroll", revealCards, { passive: true });
})();