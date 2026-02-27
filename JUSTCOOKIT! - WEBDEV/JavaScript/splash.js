$(function () {
  const AUTH_KEY = "justcookit_auth_v1";
  const splash = $("#splash-screen");
  const main = $("#main-content");
  const entryAuthModal = $("#entry-auth-modal");
  const entryModeButtons = $("[data-entry-mode]");
  const choiceView = $("#entry-choice-view");
  const loginView = $("#entry-login-view");
  const loginForm = $("#entry-login-form");
  const loginEmail = $("#entry-login-email");
  const loginError = $("#entry-login-error");
  const backToChoiceBtn = $("#entry-back-choice");
  const providerButtons = $("[data-entry-provider]");
  let pendingMethod = "login";

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showChoiceView() {
    choiceView.removeClass("is-hidden").attr("aria-hidden", "false");
    loginView.addClass("is-hidden").attr("aria-hidden", "true");
    loginEmail.val("");
    loginError.text("");
  }

  function showLoginView(mode) {
    pendingMethod = mode === "register" ? "create-account" : "login";
    choiceView.addClass("is-hidden").attr("aria-hidden", "true");
    loginView.removeClass("is-hidden").attr("aria-hidden", "false");
    loginError.text("");
    setTimeout(function () {
      loginEmail.trigger("focus");
    }, 40);
  }

  function continueToLanding(isAuth, method, email) {
    const authPayload = {
      isAuthenticated: isAuth,
      method: method || "",
      email: email || "",
      loggedAt: Date.now()
    };

    localStorage.setItem(AUTH_KEY, JSON.stringify(authPayload));
    entryAuthModal.removeClass("is-open").attr("aria-hidden", "true");
    $("body").addClass("page-transitioning");

    setTimeout(function () {
      window.location.href = "recipes.html";
    }, 260);
  }

  setTimeout(function () {
    splash.addClass("show-bg");
  }, 850);

  setTimeout(function () {
    splash.addClass("merge");
  }, 1850);

  setTimeout(function () {
    splash.addClass("exit");
  }, 2800);

  setTimeout(function () {
    splash.hide();
    main.attr("aria-hidden", "false").addClass("is-visible");

    $(".after-logo").css({ opacity: 0, transform: "translateY(10px)" })
      .animate({ opacity: 1 }, {
        duration: 450,
        step: function (now) {
          const y = 10 - (10 * now);
          $(this).css("transform", "translateY(" + y + "px)");
        }
      });

    $(".after-text").delay(120).animate({ opacity: 1 }, {
      duration: 520,
      step: function (now) {
        const y = 14 - (14 * now);
        $(this).css("transform", "translateY(" + y + "px)");
      }
    });

    $(".explore-btn").delay(260).animate({ opacity: 1 }, {
      duration: 420,
      step: function (now) {
        const y = 14 - (14 * now);
        $(this).css("transform", "translateY(" + y + "px)");
      }
    });
  }, 3500);

  $(".explore-btn").on("click", function () {
    showChoiceView();
    entryAuthModal.addClass("is-open").attr("aria-hidden", "false");
  });

  $(document).on("click", "[data-close-auth]", function () {
    entryAuthModal.removeClass("is-open").attr("aria-hidden", "true");
    showChoiceView();
  });

  entryModeButtons.on("click", function () {
    const mode = $(this).data("entryMode");
    if (mode === "guest") {
      continueToLanding(false, "guest", "");
      return;
    }
    showLoginView(mode);
  });

  loginForm.on("submit", function (event) {
    event.preventDefault();
    const email = $.trim(loginEmail.val());
    if (!isValidEmail(email)) {
      loginError.text("Please enter a valid email address.");
      loginEmail.trigger("focus");
      return;
    }
    continueToLanding(true, pendingMethod, email);
  });

  providerButtons.on("click", function () {
    const provider = $(this).data("entryProvider");
    continueToLanding(true, provider, "");
  });

  backToChoiceBtn.on("click", function () {
    showChoiceView();
  });
});
