$(function () {
  const STORAGE_KEY = "justcookit_tracker_v1";
  const AUTH_KEY = "justcookit_auth_v1";
  const THEME_KEY = "justcookit_theme_v1";
  const LANGUAGE_KEY = "justcookit_language_v1";

  const recipeDetails = {
    "ricotta-lemon": {
      title: "One-Pot Pasta With Ricotta and Lemon",
      author: "Ali Slagle",
      rating: "5 stars 18,744",
      time: "15 minutes",
      image: "images/OnePot-Pasta.png",
      ingredients: ["250g pasta", "1 cup ricotta", "1 lemon (zest + juice)", "2 tbsp olive oil", "Salt and black pepper"],
      tools: ["Deep skillet or pot", "Wooden spoon", "Zester", "Measuring cup"],
      instructions: ["Boil pasta in salted water until al dente.", "Reserve 1/2 cup pasta water, then drain.", "Mix ricotta, lemon zest, lemon juice and olive oil in the same pot.", "Add pasta and a splash of reserved water, then toss until creamy.", "Season with salt and pepper and serve warm."]
    },
    "tomato-bean-stew": {
      title: "Roasted Tomato and White Bean Stew",
      author: "Colu Henry",
      rating: "5 stars 14,060",
      time: "30 minutes",
      image: "images/ch-tomato-white-bean-stew.png",
      ingredients: ["2 cups roasted tomatoes", "1 can white beans", "1 onion", "2 garlic cloves", "1 tbsp olive oil", "1 cup broth"],
      tools: ["Sauce pot", "Knife", "Cutting board", "Wooden spoon"],
      instructions: ["Saute onion and garlic in olive oil.", "Add roasted tomatoes and cook for 3 minutes.", "Pour broth and add white beans.", "Simmer for 10 to 12 minutes until thick.", "Adjust seasoning and serve."]
    },
    "marry-me-chicken": {
      title: "Marry Me Chicken",
      author: "Naz Deravian",
      rating: "5 stars 18,162",
      time: "1 hour",
      image: "images/MaryChiciken.png",
      ingredients: ["500g chicken pieces", "1 cup cream", "3 garlic cloves", "1 tsp chili flakes", "1 tsp mixed herbs", "2 tbsp butter"],
      tools: ["Large pan", "Tongs", "Knife", "Measuring spoons"],
      instructions: ["Season chicken with salt and pepper.", "Sear chicken in butter until golden.", "Add garlic, chili flakes and herbs.", "Pour cream and simmer until sauce thickens.", "Cook until chicken is fully done and serve."]
    },
    "sticky-coconut-rice": {
      title: "Sticky Coconut Chicken and Rice",
      author: "Kay Chun",
      rating: "5 stars 16,375",
      time: "45 minutes",
      image: "images/kc-sticky-coconut-chicken-and-rice.png",
      ingredients: ["2 cups rice", "400ml coconut milk", "300g chicken", "1 onion", "2 tbsp soy sauce", "1 cup water"],
      tools: ["Pot with lid", "Pan", "Wooden spoon", "Knife"],
      instructions: ["Rinse rice and set aside.", "Saute onion and chicken in a pan.", "Add soy sauce and cook for 2 minutes.", "Add rice, coconut milk and water.", "Cover and cook on low heat until rice is tender."]
    },
    "turkey-chili": {
      title: "Turkey Chili",
      author: "Pierre Franey",
      rating: "5 stars 23,192",
      time: "40 minutes",
      image: "images/turkychilli.png",
      ingredients: ["400g ground turkey", "1 can beans", "1 onion", "2 cups tomato sauce", "1 tsp chili powder", "1 tsp cumin"],
      tools: ["Stock pot", "Ladle", "Knife", "Can opener"],
      instructions: ["Brown turkey in a pot.", "Add chopped onion and cook until soft.", "Stir in chili powder and cumin.", "Add beans and tomato sauce.", "Simmer for 20 minutes and serve."]
    },
    "garlic-noodles": {
      title: "San Francisco-Style Vietnamese American Garlic Noodles",
      author: "J. Kenji Lopez-Alt",
      rating: "5 stars 9,106",
      time: "35 minutes",
      image: "images/San Francisco-Style Vietnamese American Garlic Noodles.png",
      ingredients: ["250g noodles", "4 garlic cloves", "2 tbsp butter", "1 tbsp soy sauce", "1 tbsp oyster sauce", "Spring onion"],
      tools: ["Pot", "Saute pan", "Tongs", "Strainer"],
      instructions: ["Cook noodles until just tender.", "Melt butter and saute garlic gently.", "Add soy and oyster sauce.", "Toss in cooked noodles until coated.", "Top with spring onion and serve."]
    },
    "korean-meatballs": {
      title: "Korean BBQ-Style Meatballs",
      author: "Kay Chun",
      rating: "5 stars 13,281",
      time: "40 minutes",
      image: "images/Korean BBQ-Style Meatballs.png",
      ingredients: ["400g ground meat", "1 egg", "1/4 cup breadcrumbs", "2 tbsp gochujang", "1 tbsp soy sauce", "1 tsp sesame oil"],
      tools: ["Mixing bowl", "Baking tray", "Oven", "Brush"],
      instructions: ["Mix meat, egg and breadcrumbs.", "Shape into small balls.", "Bake at 200C for 15 to 18 minutes.", "Mix gochujang, soy and sesame oil.", "Coat baked meatballs with sauce before serving."]
    },
    "spaghetti-carbonara": {
      title: "Spaghetti Carbonara",
      author: "Ian Fisher",
      rating: "5 stars 16,281",
      time: "30 minutes",
      image: "images/Spaghetti Carbonara.png",
      ingredients: ["250g spaghetti", "2 eggs", "1/2 cup grated cheese", "100g pancetta or bacon", "Black pepper", "Salt"],
      tools: ["Pot", "Pan", "Mixing bowl", "Tongs"],
      instructions: ["Boil spaghetti in salted water.", "Cook pancetta until crisp.", "Whisk eggs and cheese in a bowl.", "Toss hot pasta with pancetta and remove from heat.", "Add egg mixture and mix quickly until silky."]
    }
  };

  const modal = $("#recipe-modal");
  const modalPanel = $(".recipe-modal-panel");
  const modalLockLogin = $("#modal-lock-login");
  const modalTitle = $("#modal-title");
  const modalSubtitle = $("#modal-subtitle");
  const modalPrep = $("#modal-prep");
  const modalCook = $("#modal-cook");
  const modalServings = $("#modal-servings");
  const modalImage = $("#modal-image");
  const modalIngredients = $("#modal-ingredients");
  const modalTools = $("#modal-tools");
  const modalInstructions = $("#modal-instructions");
  const btnFavorite = $("#btn-favorite");
  const btnTodo = $("#btn-todo");
  const btnAccomplished = $("#btn-accomplished");

  const menuLinks = $(".hub-menu-link");
  const megaMenu = $("#mega-menu");
  const panels = $(".mega-panel");
  const searchInput = $("#hub-search-input");
  const suggestionBox = $("#search-suggestions");
  const loginBtn = $("#login-btn");
  const createBtn = $("#create-btn");
  const signoutBtn = $("#signout-btn");
  const themeToggleBtn = $("#theme-toggle");
  const languageToggle = $("#language-toggle");
  const authModal = $("#auth-modal");
  const authClose = $(".auth-close");
  const authContinue = $("#auth-continue");
  const authEmail = $("#auth-email");
  const authProviderButtons = $(".auth-provider");
  const authWorkLink = $(".auth-work");
  const featuredBox = $(".featured-recipe");
  const featuredTitle = $("#featured-title");
  const featuredByline = $("#featured-byline");
  const featuredDate = $("#featured-date");
  const featuredTime = $("#featured-time");
  const featuredRating = $("#featured-rating");
  const featuredIndexText = $("#featured-index");
  const featuredImage = $("#featured-image");
  const featuredDesc = $("#featured-description");
  const featuredChips = $(".featured-chip");
  const featuredOpenBtn = $("#featured-open");
  const featuredOpenImage = $("#featured-open-image");

  const favoritesList = $("#favorites-list");
  const todoList = $("#todo-list");
  const accomplishedList = $("#accomplished-list");
  const favoritesCount = $("#favorites-count");
  const todoCount = $("#todo-count");
  const accomplishedCount = $("#accomplished-count");

  let currentRecipeId = null;
  let tracker = loadTracker();
  let isAuthenticated = loadAuthState();
  let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "en";
  let activeSuggestionIndex = -1;
  let currentSuggestions = [];
  const featuredIds = ["ricotta-lemon", "tomato-bean-stew", "marry-me-chicken", "sticky-coconut-rice", "spaghetti-carbonara"];
  const featuredDates = {
    "ricotta-lemon": "Updated Jan. 14, 2026",
    "tomato-bean-stew": "Updated Feb. 2, 2026",
    "marry-me-chicken": "Updated Jan. 7, 2026",
    "sticky-coconut-rice": "Updated Dec. 20, 2025",
    "spaghetti-carbonara": "Updated Feb. 6, 2026"
  };
  let featuredIndex = 0;
  let featuredTimer = null;

  const i18n = {
    en: {
      menu: { whatToCook: "What to Cook", recipes: "Recipes", ingredients: "Ingredients", occasions: "Occasions", about: "About" },
      searchPlaceholder: "What would you like to cook?",
      themeButton: "Dark mode",
      themeButtonLight: "Light mode",
      login: "Log in",
      create: "Create free account",
      signout: "Sign out",
      authTitle: "Enter your email address<br />to log in or create an account.",
      authLabel: "Email address",
      authContinue: "Continue",
      authOr: "or",
      authPolicy: 'By continuing, you agree to the <a href="terms.html">Terms of Sale</a>, <a href="terms.html">Terms of Service</a>, and <a href="privacy.html">Privacy Policy</a>.',
      authGoogle: "Continue with Google",
      authApple: "Continue with Apple",
      authSso: "Continue with work or school single sign-on >"
    },
    tl: {
      menu: { whatToCook: "Ano ang Lulutuin", recipes: "Mga Recipe", ingredients: "Sangkap", occasions: "Okasyon", about: "Tungkol" },
      searchPlaceholder: "Anong gusto mong lutuin?",
      themeButton: "Dark mode",
      themeButtonLight: "Light mode",
      login: "Mag log in",
      create: "Gumawa ng account",
      signout: "Mag sign out",
      authTitle: "Ilagay ang email address<br />para mag log in o gumawa ng account.",
      authLabel: "Email address",
      authContinue: "Magpatuloy",
      authOr: "o",
      authPolicy: 'Sa pagpapatuloy, sumasang-ayon ka sa <a href="terms.html">Terms of Sale</a>, <a href="terms.html">Terms of Service</a>, at <a href="privacy.html">Privacy Policy</a>.',
      authGoogle: "Magpatuloy gamit ang Google",
      authApple: "Magpatuloy gamit ang Apple",
      authSso: "Magpatuloy gamit ang work/school single sign-on >"
    },
    es: {
      menu: { whatToCook: "Que cocinar", recipes: "Recetas", ingredients: "Ingredientes", occasions: "Ocasiones", about: "Acerca de" },
      searchPlaceholder: "Que te gustaria cocinar?",
      themeButton: "Modo oscuro",
      themeButtonLight: "Modo claro",
      login: "Iniciar sesion",
      create: "Crear cuenta gratis",
      signout: "Cerrar sesion",
      authTitle: "Ingresa tu correo electronico<br />para iniciar sesion o crear una cuenta.",
      authLabel: "Correo electronico",
      authContinue: "Continuar",
      authOr: "o",
      authPolicy: 'Al continuar, aceptas los <a href="terms.html">Terminos de Venta</a>, <a href="terms.html">Terminos de Servicio</a> y la <a href="privacy.html">Politica de Privacidad</a>.',
      authGoogle: "Continuar con Google",
      authApple: "Continuar con Apple",
      authSso: "Continuar con inicio de sesion de trabajo/escuela >"
    }
  };

  $(".recipe-card, .collection-card").hide().each(function (index) {
    $(this).delay(index * 40).fadeIn(180);
  });

  function loadTracker() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { favorites: [], todo: [], accomplished: [] };
      const parsed = JSON.parse(raw);
      return {
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        todo: Array.isArray(parsed.todo) ? parsed.todo : [],
        accomplished: Array.isArray(parsed.accomplished) ? parsed.accomplished : []
      };
    } catch (error) {
      return { favorites: [], todo: [], accomplished: [] };
    }
  }

  function loadAuthState() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) return false;
      if (raw === "1") return true;
      if (raw === "0") return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.isAuthenticated);
    } catch (error) {
      return false;
    }
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    const t = i18n[currentLanguage] || i18n.en;
    $("body").toggleClass("dark-mode", isDark);
    themeToggleBtn.text(isDark ? t.themeButtonLight : t.themeButton);
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }

  function applyLanguage(lang) {
    const safeLang = i18n[lang] ? lang : "en";
    currentLanguage = safeLang;
    const t = i18n[safeLang];
    localStorage.setItem(LANGUAGE_KEY, safeLang);
    languageToggle.val(safeLang);

    menuLinks.filter("[data-menu='what-to-cook']").text(t.menu.whatToCook);
    menuLinks.filter("[data-menu='recipes']").text(t.menu.recipes);
    menuLinks.filter("[data-menu='ingredients']").text(t.menu.ingredients);
    menuLinks.filter("[data-menu='occasions']").text(t.menu.occasions);
    menuLinks.filter("[data-menu='about']").text(t.menu.about);

    searchInput.attr("placeholder", t.searchPlaceholder);
    loginBtn.text(t.login);
    createBtn.text(t.create);
    signoutBtn.text(t.signout);

    $(".auth-panel h3").html(t.authTitle);
    $(".auth-panel label[for='auth-email']").text(t.authLabel);
    authContinue.text(t.authContinue);
    $(".auth-divider").text(t.authOr);
    $(".auth-policy").html(t.authPolicy);
    authProviderButtons.eq(0).text(t.authGoogle);
    authProviderButtons.eq(1).text(t.authApple);
    authWorkLink.text(t.authSso);

    const savedTheme = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(savedTheme);
  }

  function saveTracker() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tracker));
  }

  function hasIn(listName, recipeId) {
    return tracker[listName].includes(recipeId);
  }

  function addTo(listName, recipeId) {
    if (!hasIn(listName, recipeId)) tracker[listName].push(recipeId);
  }

  function removeFrom(listName, recipeId) {
    tracker[listName] = tracker[listName].filter(function (id) { return id !== recipeId; });
  }

  function renderTrackerList($el, ids, listName) {
    $el.empty();
    if (!ids.length) {
      $el.append('<li class="tracker-item"><span>No items yet</span></li>');
      return;
    }

    ids.forEach(function (id) {
      const item = recipeDetails[id];
      if (!item) return;
      $el.append(
        '<li class="tracker-item">' +
          "<span>" + item.title + "</span>" +
          '<button class="tracker-remove" data-list="' + listName + '" data-id="' + id + '" type="button">Remove</button>' +
        "</li>"
      );
    });
  }

  function renderTracker() {
    favoritesCount.text(tracker.favorites.length);
    todoCount.text(tracker.todo.length);
    accomplishedCount.text(tracker.accomplished.length);

    renderTrackerList(favoritesList, tracker.favorites, "favorites");
    renderTrackerList(todoList, tracker.todo, "todo");
    renderTrackerList(accomplishedList, tracker.accomplished, "accomplished");
  }

  function updateModalActionState() {
    if (!currentRecipeId) return;
    btnFavorite.toggleClass("is-active", hasIn("favorites", currentRecipeId))
      .text(hasIn("favorites", currentRecipeId) ? "Fav Added" : "Fav");
    btnTodo.toggleClass("is-active", hasIn("todo", currentRecipeId))
      .text(hasIn("todo", currentRecipeId) ? "In To-Do" : "To-Do");
    btnAccomplished.toggleClass("is-active", hasIn("accomplished", currentRecipeId))
      .text(hasIn("accomplished", currentRecipeId) ? "Done" : "Done");
  }

  function openRecipeModal(recipeId) {
    const details = recipeDetails[recipeId];
    if (!details) return;

    currentRecipeId = recipeId;
    modalTitle.text(details.title);
    modalSubtitle.text("By " + details.author + " · " + details.rating + " · " + details.time);
    modalPrep.text(details.prep || "10m");
    modalCook.text(details.cook || details.time);
    modalServings.text(details.servings || "2");
    modalImage.attr("src", details.image).attr("alt", details.title);
    modalIngredients.empty();
    modalTools.empty();
    modalInstructions.empty();

    details.ingredients.forEach(function (item) {
      modalIngredients.append("<li>" + item + "</li>");
    });
    details.tools.forEach(function (item) {
      modalTools.append("<li>" + item + "</li>");
    });
    details.instructions.forEach(function (item) {
      modalInstructions.append("<li>" + item + "</li>");
    });
    modalPanel.toggleClass("requires-auth", !isAuthenticated);
    updateModalActionState();
    modal.addClass("is-open").attr("aria-hidden", "false");
    $("body").css("overflow", "hidden");
  }

  function closeRecipeModal() {
    modal.removeClass("is-open").attr("aria-hidden", "true");
    $("body").css("overflow", "");
  }

  function openAuthModal() {
    authModal.addClass("is-open").attr("aria-hidden", "false");
    $("body").css("overflow", "hidden");
    setTimeout(function () { authEmail.trigger("focus"); }, 80);
  }

  function closeAuthModal() {
    authModal.removeClass("is-open").attr("aria-hidden", "true");
    $("body").css("overflow", "");
  }

  function setAuthenticated(value) {
    isAuthenticated = value;
    if (value) {
      const currentRaw = localStorage.getItem(AUTH_KEY);
      let email = "";
      let method = "email";
      try {
        if (currentRaw && currentRaw !== "1" && currentRaw !== "0") {
          const parsed = JSON.parse(currentRaw);
          email = parsed.email || "";
          method = parsed.method || "email";
        }
      } catch (error) {
        email = "";
      }

      localStorage.setItem(AUTH_KEY, JSON.stringify({
        isAuthenticated: true,
        method: method,
        email: email,
        loggedAt: Date.now()
      }));
    } else {
      localStorage.setItem(AUTH_KEY, JSON.stringify({
        isAuthenticated: false,
        method: "",
        email: "",
        loggedAt: Date.now()
      }));
    }

    modalPanel.toggleClass("requires-auth", !isAuthenticated);
    loginBtn.toggleClass("is-hidden", isAuthenticated);
    createBtn.toggleClass("is-hidden", isAuthenticated);
    signoutBtn.toggleClass("is-hidden", !isAuthenticated);
  }

  function setFeatured(recipeId, withFade) {
    const details = recipeDetails[recipeId];
    if (!details) return;

    const update = function () {
      featuredTitle.text(details.title);
      featuredByline.text("By " + details.author);
      featuredDate.text(featuredDates[recipeId] || "Updated Jan. 1, 2026");
      featuredTime.text(details.time);
      featuredRating.text(details.rating);
      featuredIndexText.text((featuredIndex + 1) + " / " + featuredIds.length);
      featuredImage.attr("src", details.image).attr("alt", details.title);
      featuredDesc.text(details.description);
      featuredChips.removeClass("is-active");
      featuredChips.filter("[data-featured-id='" + recipeId + "']").addClass("is-active");
      featuredBox.attr("data-featured-id", recipeId);
    };

    if (!withFade) {
      update();
      return;
    }

    featuredBox.addClass("is-fading");
    setTimeout(function () {
      update();
      featuredBox.removeClass("is-fading");
    }, 180);
  }

  function goNextFeatured() {
    featuredIndex = (featuredIndex + 1) % featuredIds.length;
    setFeatured(featuredIds[featuredIndex], true);
  }

  function restartFeaturedTimer() {
    if (featuredTimer) clearInterval(featuredTimer);
    featuredTimer = setInterval(goNextFeatured, 4200);
  }

  function focusRecipeCard(recipeId, openModalToo) {
    const card = $(".recipe-card[data-recipe-id='" + recipeId + "']");
    if (!card.length) return;

    card[0].scrollIntoView({ behavior: "smooth", block: "center" });
    card.stop(true, true).animate({ opacity: 0.72 }, 110).animate({ opacity: 1 }, 180);
    if (openModalToo) {
      setTimeout(function () {
        openRecipeModal(recipeId);
      }, 280);
    }
  }

  $(".recipe-card").on("click", function () {
    openRecipeModal($(this).data("recipe-id"));
  });

  $(".recipe-card").on("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openRecipeModal($(this).data("recipe-id"));
    }
  });

  btnFavorite.on("click", function () {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    if (!currentRecipeId) return;
    if (hasIn("favorites", currentRecipeId)) removeFrom("favorites", currentRecipeId);
    else addTo("favorites", currentRecipeId);
    saveTracker();
    renderTracker();
    updateModalActionState();
  });

  btnTodo.on("click", function () {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    if (!currentRecipeId) return;
    if (hasIn("todo", currentRecipeId)) removeFrom("todo", currentRecipeId);
    else addTo("todo", currentRecipeId);
    saveTracker();
    renderTracker();
    updateModalActionState();
  });

  btnAccomplished.on("click", function () {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    if (!currentRecipeId) return;
    if (hasIn("accomplished", currentRecipeId)) removeFrom("accomplished", currentRecipeId);
    else addTo("accomplished", currentRecipeId);
    removeFrom("todo", currentRecipeId);
    saveTracker();
    renderTracker();
    updateModalActionState();
  });

  $(document).on("click", ".tracker-remove", function () {
    const list = $(this).data("list");
    const id = $(this).data("id");
    removeFrom(list, id);
    saveTracker();
    renderTracker();
    updateModalActionState();
  });

  $(".recipe-modal-close").on("click", function () {
    closeRecipeModal();
  });

  modal.on("click", function (event) {
    if ($(event.target).is(".recipe-modal")) closeRecipeModal();
  });

  loginBtn.on("click", function () {
    openAuthModal();
  });

  createBtn.on("click", function () {
    openAuthModal();
  });

  authClose.on("click", function () {
    closeAuthModal();
  });

  authModal.on("click", function (event) {
    if ($(event.target).is(".auth-modal")) closeAuthModal();
  });

  authContinue.on("click", function () {
    const email = authEmail.val().trim();
    if (!email || !email.includes("@")) {
      authEmail.css("border-color", "#d82020");
      authEmail.trigger("focus");
      return;
    }
    authEmail.css("border-color", "#111");
    setAuthenticated(true);
    closeAuthModal();
    updateModalActionState();
  });

  authProviderButtons.on("click", function () {
    setAuthenticated(true);
    closeAuthModal();
    updateModalActionState();
  });

  authWorkLink.on("click", function (event) {
    event.preventDefault();
    setAuthenticated(true);
    closeAuthModal();
    updateModalActionState();
  });

  modalLockLogin.on("click", function () {
    openAuthModal();
  });

  signoutBtn.on("click", function () {
    setAuthenticated(false);
    closeAuthModal();
    updateModalActionState();
  });

  themeToggleBtn.on("click", function () {
    const isDark = $("body").hasClass("dark-mode");
    applyTheme(isDark ? "light" : "dark");
  });

  languageToggle.on("change", function () {
    applyLanguage($(this).val());
  });

  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && modal.hasClass("is-open")) closeRecipeModal();
    if (event.key === "Escape" && authModal.hasClass("is-open")) closeAuthModal();
  });

  function openMenuPanel(key) {
    menuLinks.removeClass("is-active");
    panels.removeClass("is-open");
    menuLinks.filter("[data-menu='" + key + "']").addClass("is-active");
    panels.filter("[data-panel='" + key + "']").addClass("is-open");
  }

  menuLinks.on("mouseenter", function () {
    openMenuPanel($(this).data("menu"));
  });

  menuLinks.on("click", function (event) {
    event.preventDefault();
    openMenuPanel($(this).data("menu"));
  });

  megaMenu.on("mouseleave", function () {
    openMenuPanel("what-to-cook");
  });

  function getSearchMatches(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return Object.keys(recipeDetails)
      .map(function (id) {
        const item = recipeDetails[id];
        const haystack = (item.title + " " + item.author).toLowerCase();
        return { id: id, title: item.title, score: haystack.includes(q) ? haystack.indexOf(q) : -1 };
      })
      .filter(function (x) { return x.score >= 0; })
      .sort(function (a, b) { return a.score - b.score; })
      .slice(0, 6);
  }

  function closeSuggestions() {
    suggestionBox.removeClass("is-open").empty();
    activeSuggestionIndex = -1;
    currentSuggestions = [];
  }

  function renderSuggestions(matches) {
    suggestionBox.empty();
    if (!matches.length) {
      closeSuggestions();
      return;
    }

    currentSuggestions = matches;
    matches.forEach(function (match, index) {
      const item = $('<li class="search-suggestion-item" data-id="' + match.id + '">' + match.title + "</li>");
      if (index === activeSuggestionIndex) item.addClass("is-active");
      suggestionBox.append(item);
    });
    suggestionBox.addClass("is-open");
  }

  searchInput.on("input", function () {
    activeSuggestionIndex = -1;
    renderSuggestions(getSearchMatches($(this).val()));
  });

  searchInput.on("keydown", function (event) {
    if (!currentSuggestions.length && event.key !== "Enter") return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      activeSuggestionIndex = (activeSuggestionIndex + 1) % currentSuggestions.length;
      renderSuggestions(currentSuggestions);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      activeSuggestionIndex = (activeSuggestionIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
      renderSuggestions(currentSuggestions);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = activeSuggestionIndex >= 0 ? currentSuggestions[activeSuggestionIndex] : getSearchMatches(searchInput.val())[0];
      if (selected) {
        searchInput.val(selected.title);
        closeSuggestions();
        focusRecipeCard(selected.id, false);
      }
    } else if (event.key === "Escape") {
      closeSuggestions();
    }
  });

  suggestionBox.on("click", ".search-suggestion-item", function () {
    const id = $(this).data("id");
    const item = recipeDetails[id];
    if (!item) return;
    searchInput.val(item.title);
    closeSuggestions();
    focusRecipeCard(id, false);
  });

  $(document).on("click", function (event) {
    if (!$(event.target).closest(".hub-search").length) {
      closeSuggestions();
    }
  });

  featuredChips.on("click", function () {
    const id = $(this).data("featured-id");
    const idx = featuredIds.indexOf(id);
    if (idx < 0) return;
    featuredIndex = idx;
    setFeatured(id, true);
    restartFeaturedTimer();
  });

  featuredOpenBtn.on("click", function () {
    openRecipeModal(featuredIds[featuredIndex]);
  });

  featuredOpenImage.on("click keydown", function (event) {
    if (event.type === "click" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openRecipeModal(featuredIds[featuredIndex]);
    }
  });

  $(window).on("scroll", function () {
    const rect = featuredOpenImage[0].getBoundingClientRect();
    const mid = window.innerHeight * 0.5;
    const delta = rect.top - mid;
    const y = Math.max(-18, Math.min(18, delta * -0.05));
    featuredImage.css("transform", "translateY(" + y + "px) scale(1.03)");
  });

  setFeatured(featuredIds[featuredIndex], false);
  restartFeaturedTimer();
  applyLanguage(currentLanguage);
  setAuthenticated(isAuthenticated);

  renderTracker();
});
