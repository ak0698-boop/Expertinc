(function () {
    "use strict";

    var key = "expertinc_analytics_consent";
    var loaded = false;
    var preference = null;

    try {
        preference = localStorage.getItem(key);
    } catch (e) {}

    // Store only the first page path for this tab after analytics consent.
    // Do not store query strings, search terms, customer details or referrers.
    function rememberEntryPage() {
        try {
            if (preference !== "accepted") return;
            if (sessionStorage.getItem("expert_seo_entry_page")) return;
            var path = window.location.pathname || "/";
            if (path === "/thank-you.html") return;
            if (!/^\/[a-zA-Z0-9/_-]*(?:\.html)?$/.test(path)) return;
            sessionStorage.setItem("expert_seo_entry_page", path.slice(0, 120));
        } catch (e) {}
    }

    function loadAnalytics() {
        if (loaded) return;
        rememberEntryPage();
        loaded = true;

        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        var ga = document.createElement("script");
        ga.async = true;
        ga.src = "https://www.googletagmanager.com/gtag/js?id=G-ZP5SQHZ562";
        document.head.appendChild(ga);

        gtag("js", new Date());
        gtag("config", "G-ZP5SQHZ562", {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
        });

        window.clarity = window.clarity || function () {
            (window.clarity.q = window.clarity.q || []).push(arguments);
        };

        var cl = document.createElement("script");
        cl.async = true;
        cl.src = "https://www.clarity.ms/tag/zlplut239k";
        document.head.appendChild(cl);
    }

    if (preference === "accepted") {
        loadAnalytics();
    }

    function savePreference(value) {
        var previous = preference;
        preference = value;

        try {
            localStorage.setItem(key, value);
        } catch (e) {}

        if (value === "accepted") {
            loadAnalytics();
        }

        if (value === "rejected" && loaded) {
            window["ga-disable-G-ZP5SQHZ562"] = true;

            if (typeof window.clarity === "function") {
                window.clarity("consent", false);
            }

            document.cookie.split(";").forEach(function (cookie) {
                var name = cookie.split("=")[0].trim();

                if (/^(_ga|_clck|_clsk|_gid|_gat)/.test(name)) {
                    document.cookie = name +
                        "=; Max-Age=0; path=/";
                    document.cookie = name +
                        "=; Max-Age=0; path=/; domain=.expertinc.in";
                }
            });

            location.reload();
        }
    }

    function initBanner() {
        var style = document.createElement("style");

        style.textContent = `
        #expert-cookie-banner {
            position: fixed;
            bottom: 20px;
            left: 20px;
            width: 460px;
            max-width: calc(100% - 40px);
            box-sizing: border-box;
            background: #ffffff;
            color: #172033;
            padding: 22px;
            border: 1px solid #dbe2ea;
            border-radius: 12px;
            box-shadow: 0 8px 35px rgba(0,0,0,.18);
            z-index: 99999;
            font-family: Arial,sans-serif;
            font-size: 14px;
            line-height: 1.6;
        }
        #expert-cookie-banner h3 {
            margin: 0 0 8px;
            font-size: 19px;
            color: #10233f;
        }
        #expert-cookie-banner p {
            margin: 0 0 14px;
        }
        .expert-cookie-actions {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }
        .expert-cookie-actions button {
            flex: 1;
            padding: 11px 15px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            border: 1px solid #174d89;
        }
        #expert-cookie-accept {
            background: #174d89;
            color: white;
        }
        #expert-cookie-reject {
            background: white;
            color: #174d89;
        }
        `;

        document.head.appendChild(style);

        var banner = document.createElement("section");
        banner.id = "expert-cookie-banner";
        banner.setAttribute("role", "region");
        banner.setAttribute("aria-label", "Analytics preferences");

        banner.innerHTML = `
            <h3>Your Privacy Matters</h3>
            <p>We use optional analytics to understand
            website usage and improve your experience.
            You can accept or reject analytics tracking.</p>
            <p><a href="/privacy.html">Privacy Policy</a></p>
            <div class="expert-cookie-actions">
                <button id="expert-cookie-accept"
                type="button">Accept Analytics</button>
                <button id="expert-cookie-reject"
                type="button">Reject Analytics</button>
            </div>
        `;

        document.body.appendChild(banner);
        banner.hidden = preference !== null;

        document.getElementById("expert-cookie-accept")
            .addEventListener("click", function () {
                savePreference("accepted");
                banner.hidden = true;
            });

        document.getElementById("expert-cookie-reject")
            .addEventListener("click", function () {
                savePreference("rejected");
                banner.hidden = true;
            });

        var footer = document.querySelector("footer");

        if (footer) {
            var settings = document.createElement("button");
            settings.type = "button";
            settings.textContent = "Cookie Settings";
            settings.style.cssText =
                "background:none;border:0;color:inherit;" +
                "text-decoration:underline;cursor:pointer;padding:8px;";

            settings.addEventListener("click", function () {
                banner.hidden = false;
            });

            footer.appendChild(settings);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initBanner);
    } else {
        initBanner();
    }
})();