(() => {
  "use strict";

  const header = document.querySelector("#header");
  const headerToggleButton = document.querySelector(".header-toggle");

  const toggleHeader = () => {
    if (!header || !headerToggleButton) return;
    header.classList.toggle("header-show");
    headerToggleButton.classList.toggle("bi-list");
    headerToggleButton.classList.toggle("bi-x");
  };

  headerToggleButton?.addEventListener("click", toggleHeader);

  document.querySelectorAll("#navmenu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (header?.classList.contains("header-show")) toggleHeader();
    });
  });

  const preloader = document.querySelector("#preloader");
  if (preloader) {
    window.addEventListener("load", () => preloader.remove());
  }

  const scrollTop = document.querySelector("#scroll-top");
  const updateScrollTop = () => {
    scrollTop?.classList.toggle("active", window.scrollY > 100);
  };

  scrollTop?.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("load", updateScrollTop);
  document.addEventListener("scroll", updateScrollTop, { passive: true });

  window.addEventListener("load", () => {
    if (window.AOS) {
      AOS.init({
        duration: 650,
        easing: "ease-in-out",
        once: true,
        mirror: false
      });
    }

    if (window.GLightbox) {
      GLightbox({
        selector: ".glightbox",
        touchNavigation: true,
        loop: true
      });
    }
  });

  const typedElement = document.querySelector(".typed");
  if (typedElement && window.Typed) {
    const strings = typedElement.dataset.typedItems
      .split(",")
      .map((item) => item.trim());

    new Typed(".typed", {
      strings,
      loop: true,
      typeSpeed: 70,
      backSpeed: 35,
      backDelay: 1900
    });
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll("#navmenu a")];

  const updateActiveNavigation = () => {
    const position = window.scrollY + 180;
    let activeId = sections[0]?.id;

    sections.forEach((section) => {
      if (position >= section.offsetTop) activeId = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${activeId}`);
    });
  };

  window.addEventListener("load", updateActiveNavigation);
  document.addEventListener("scroll", updateActiveNavigation, { passive: true });

  const rpsGame = document.querySelector("#game");
  if (rpsGame) {
    const choices = {
      rock: { label: "سنگ", icon: "✊", beats: "scissors" },
      paper: { label: "کاغذ", icon: "✋", beats: "rock" },
      scissors: { label: "قیچی", icon: "✌️", beats: "paper" }
    };
    const choiceKeys = Object.keys(choices);
    const optionButtons = [...rpsGame.querySelectorAll(".rps-option")];
    const playerChoice = rpsGame.querySelector("#rps-player-choice");
    const computerChoice = rpsGame.querySelector("#rps-computer-choice");
    const playerLabel = rpsGame.querySelector("#rps-player-label");
    const computerLabel = rpsGame.querySelector("#rps-computer-label");
    const message = rpsGame.querySelector("#rps-message");
    const detail = rpsGame.querySelector("#rps-detail");
    const playerScoreElement = rpsGame.querySelector("#rps-player-score");
    const computerScoreElement = rpsGame.querySelector("#rps-computer-score");
    const roundElement = rpsGame.querySelector("#rps-round");
    const resetButton = rpsGame.querySelector("#rps-reset");
    const numberFormatter = new Intl.NumberFormat("fa-IR");
    let scores = { player: 0, computer: 0, round: 0 };
    let revealTimer;
    let isPlaying = false;

    const updateScores = () => {
      playerScoreElement.textContent = numberFormatter.format(scores.player);
      computerScoreElement.textContent = numberFormatter.format(scores.computer);
      roundElement.textContent = numberFormatter.format(scores.round);
    };

    const setOptionsDisabled = (disabled) => {
      optionButtons.forEach((button) => {
        button.disabled = disabled;
      });
    };

    const announceResult = (playerKey, computerKey) => {
      const player = choices[playerKey];
      const computer = choices[computerKey];
      scores.round += 1;
      message.classList.remove("is-win", "is-loss", "is-draw");

      if (playerKey === computerKey) {
        message.textContent = "مساوی شد!";
        message.classList.add("is-draw");
        detail.textContent = `هر دو ${player.label} را انتخاب کردید.`;
      } else if (player.beats === computerKey) {
        scores.player += 1;
        message.textContent = "این دور را بردی!";
        message.classList.add("is-win");
        detail.textContent = `${player.label}، ${computer.label} را شکست می‌دهد.`;
      } else {
        scores.computer += 1;
        message.textContent = "این دور برای رایانه بود";
        message.classList.add("is-loss");
        detail.textContent = `${computer.label}، ${player.label} را شکست می‌دهد.`;
      }

      updateScores();
    };

    const playRound = (playerKey) => {
      if (isPlaying || !choices[playerKey]) return;
      isPlaying = true;
      setOptionsDisabled(true);

      optionButtons.forEach((button) => {
        const isSelected = button.dataset.choice === playerKey;
        button.classList.toggle("is-selected", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
      });

      const player = choices[playerKey];
      playerChoice.textContent = player.icon;
      playerChoice.setAttribute("aria-label", `انتخاب تو: ${player.label}`);
      playerChoice.classList.add("is-revealed");
      playerLabel.textContent = player.label;

      computerChoice.textContent = "…";
      computerChoice.setAttribute("aria-label", "رایانه در حال انتخاب است");
      computerChoice.classList.remove("is-revealed");
      computerChoice.classList.add("is-thinking");
      computerLabel.textContent = "در حال انتخاب…";
      message.textContent = "رایانه فکر می‌کند…";
      message.classList.remove("is-win", "is-loss", "is-draw");
      detail.textContent = "";

      revealTimer = window.setTimeout(() => {
        const computerKey = choiceKeys[Math.floor(Math.random() * choiceKeys.length)];
        const computer = choices[computerKey];
        computerChoice.textContent = computer.icon;
        computerChoice.setAttribute("aria-label", `انتخاب رایانه: ${computer.label}`);
        computerChoice.classList.remove("is-thinking");
        computerChoice.classList.add("is-revealed");
        computerLabel.textContent = computer.label;
        announceResult(playerKey, computerKey);
        setOptionsDisabled(false);
        isPlaying = false;
      }, 550);
    };

    optionButtons.forEach((button) => {
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => playRound(button.dataset.choice));
    });

    resetButton?.addEventListener("click", () => {
      window.clearTimeout(revealTimer);
      scores = { player: 0, computer: 0, round: 0 };
      isPlaying = false;
      setOptionsDisabled(false);
      optionButtons.forEach((button) => {
        button.classList.remove("is-selected");
        button.setAttribute("aria-pressed", "false");
      });
      playerChoice.textContent = "؟";
      computerChoice.textContent = "؟";
      playerChoice.classList.remove("is-revealed", "is-thinking");
      computerChoice.classList.remove("is-revealed", "is-thinking");
      playerChoice.setAttribute("aria-label", "هنوز انتخاب نشده است");
      computerChoice.setAttribute("aria-label", "هنوز انتخاب نشده است");
      playerLabel.textContent = "منتظر انتخاب";
      computerLabel.textContent = "در انتظار تو";
      message.textContent = "حرکتت را انتخاب کن";
      message.classList.remove("is-win", "is-loss", "is-draw");
      detail.textContent = "سنگ، قیچی را می‌شکند؛ کاغذ، سنگ را می‌پوشاند.";
      updateScores();
    });
  }

  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();
})();
