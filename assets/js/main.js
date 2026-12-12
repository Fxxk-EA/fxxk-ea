/* FXXK EA — interactions. Small, dependency-free, and honest. */
(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".scroll-progress span");
  const navLinks = [...document.querySelectorAll(".primary-nav__links .nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];

  /* Header state, reading progress, and scroll spy ------------------------ */

  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;

    window.requestAnimationFrame(() => {
      const y = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;

      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (progress) progress.style.width = `${scrollable > 0 ? Math.min(y / scrollable, 1) * 100 : 0}%`;

      let current = "";
      for (const section of sections) {
        if (section.offsetTop - 190 <= y) current = section.id;
      }

      for (const link of navLinks) {
        const active = link.getAttribute("href") === `#${current}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }

      ticking = false;
    });
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* Reveal on scroll ------------------------------------------------------ */

  const revealElements = [...document.querySelectorAll(".reveal")];

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 }
    );

    for (const element of revealElements) revealObserver.observe(element);
  } else {
    for (const element of revealElements) element.classList.add("is-visible");
  }

  /* Mobile navigation ----------------------------------------------------- */

  const menuButton = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector("#mobile-nav");
  const menuClosers = document.querySelectorAll("[data-menu-close], [data-menu-link]");

  const setMenuState = (open) => {
    if (!menuButton) return;
    menuButton.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  };

  if (menuButton && mobileNav && typeof mobileNav.showModal === "function") {
    menuButton.addEventListener("click", () => {
      if (mobileNav.open) {
        mobileNav.close();
      } else {
        mobileNav.showModal();
        setMenuState(true);
      }
    });

    mobileNav.addEventListener("close", () => setMenuState(false));

    for (const closer of menuClosers) {
      closer.addEventListener("click", () => mobileNav.close());
    }
  }

  /* Game dossiers --------------------------------------------------------- */

  const games = {
    "iron-lullaby": {
      kicker: "GAME DOSSIER / 01",
      status: "NOW SHIPPING / 2026",
      title: "IRON LULLABY",
      cn: "钢铁摇篮曲",
      image: "assets/img/games/iron-lullaby.svg",
      alt: "《IRON LULLABY》封面：一台身披蓝色余晖的巨型机甲伫立在铅灰色荒原上。",
      desc: "钢铁平原正在忘记一切。你是最后一名还能听见“摇篮曲”的驾驶员。驾驶一台退役的旧式战机，穿过被遗弃的战场，把一段被删除的记忆送回它该去的地方。这是一个关于父辈、机器与告别的故事。它有开头，有结尾，发售当天就是完整的。",
      features: [
        "完整单人战役，约 18—22 小时",
        "全程离线可玩，无需登录",
        "4 个结局，没有一个是付费解锁的",
        "发售后只有修复补丁与新游戏+"
      ],
      genre: "单人动作叙事",
      release: "2026 年 11 月 13 日",
      platform: "PC / PS5 / Xbox Series X|S",
      state: "已压盘 / 已发售"
    },
    "last-server": {
      kicker: "GAME DOSSIER / 02",
      status: "IN DEVELOPMENT / 2027",
      title: "LAST SERVER",
      cn: "最后服务器",
      image: "assets/img/games/last-server.svg",
      alt: "《LAST SERVER》封面：黑暗机房中一台孤立的服务器塔，地面延伸着青色网格。",
      desc: "一款关于“离开之后”的战术射击游戏。官方服务器关闭的那一天，游戏不会跟着消失：服务端程序、地图编辑器和完整的模组接口会随游戏一并交付。我们负责把灯打开，你们决定战争持续多久。",
      features: [
        "官方服务器关闭后仍可自建房间",
        "服务端与地图编辑器随游戏交付",
        "没有战斗通行证，没有每日任务",
        "跨平台联机，不需要绑定账号"
      ],
      genre: "战术第一人称射击",
      release: "预计 2027 年",
      platform: "PC / PS5 / Xbox Series X|S",
      state: "开发中 / 自建服务器可用"
    },
    "split-screen": {
      kicker: "GAME DOSSIER / 03",
      status: "IN DEVELOPMENT / 2027",
      title: "SPLIT SCREEN",
      cn: "分屏",
      image: "assets/img/games/split-screen.svg",
      alt: "《SPLIT SCREEN》封面：蓝色与橙色斜向分割的画面，两只手柄在中央交错。",
      desc: "一张沙发，两个手柄，零个账号。这是一款为还愿意坐在同一块屏幕前的人制作的合作冒险。你们会争吵、互相埋怨，然后在最后一关默契地同时按下按钮。游戏不会问你们“是否在线”，因为它知道你们就在旁边。",
      features: [
        "本地双人同屏合作，全程离线",
        "共享屏幕，各自独立存档",
        "一个周末能通关，不强迫每日登录",
        "包含让朋友互相陷害的“友情模式”"
      ],
      genre: "本地合作冒险",
      release: "预计 2027 年",
      platform: "PC / Nintendo / PlayStation / Xbox",
      state: "开发中 / 无需账号"
    }
  };

  const gameDialog = document.querySelector("#game-dialog");
  const gameTriggers = [...document.querySelectorAll("[data-game]")];
  const dialogClose = document.querySelector("[data-dialog-close]");

  const fields = {
    image: document.querySelector("#game-dialog-image"),
    kicker: document.querySelector("#game-dialog-kicker"),
    status: document.querySelector("#game-dialog-status"),
    title: document.querySelector("#game-dialog-title"),
    cn: document.querySelector("#game-dialog-cn"),
    desc: document.querySelector("#game-dialog-desc"),
    features: document.querySelector("#game-dialog-features"),
    genre: document.querySelector("#game-dialog-genre"),
    release: document.querySelector("#game-dialog-release"),
    platform: document.querySelector("#game-dialog-platform"),
    state: document.querySelector("#game-dialog-state")
  };

  const setDialogContent = (game) => {
    if (!fields.image) return;

    fields.image.src = game.image;
    fields.image.alt = game.alt;
    fields.kicker.textContent = game.kicker;
    fields.status.textContent = game.status;
    fields.title.textContent = game.title;
    fields.cn.textContent = game.cn;
    fields.desc.textContent = game.desc;
    fields.genre.textContent = game.genre;
    fields.release.textContent = game.release;
    fields.platform.textContent = game.platform;
    fields.state.textContent = game.state;
    fields.features.replaceChildren();

    for (const feature of game.features) {
      const item = document.createElement("li");
      item.textContent = feature;
      fields.features.append(item);
    }
  };

  if (gameDialog && fields.image && typeof gameDialog.showModal === "function") {
    for (const trigger of gameTriggers) {
      trigger.addEventListener("click", () => {
        const game = games[trigger.dataset.game];
        if (!game) return;
        setDialogContent(game);
        gameDialog.showModal();
        document.body.classList.add("dialog-open");
      });
    }

    if (dialogClose) {
      dialogClose.addEventListener("click", () => gameDialog.close());
    }

    gameDialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
    });

    gameDialog.addEventListener("click", (event) => {
      if (event.target === gameDialog) gameDialog.close();
    });
  }

  /* Small details --------------------------------------------------------- */

  const year = document.querySelector("#copyright-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
