$(function () {
  const splash = $("#splash-screen");
  const main = $("#main-content");
  const intro = $(".after-splash-content");
  const hub = $("#recipe-hub");
  const hubGrid = $(".hub-grid");

  // Sequence: logo first -> show splash image -> combine -> exit.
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
    splash.addClass("hidden");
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
    $(this).animate({ opacity: 0.82 }, 120).animate({ opacity: 1 }, 180);
    intro.stop(true, true).fadeOut(340, function () {
      hub.attr("aria-hidden", "false").addClass("is-visible");
      hubGrid.removeClass("is-animated");
      setTimeout(function () {
        hubGrid.addClass("is-animated");
      }, 60);
    });
  });
});
