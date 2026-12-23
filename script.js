"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Открыть меню");
  navigation.classList.remove("is-open");
}
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  navigation.classList.toggle("is-open", open);
});
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});

const modules = {
  texture: {
    title: "Почувствовать рельеф",
    gesture: "Проводить · Исследовать",
    description:
      "Мягкие параллельные рёбра предлагают провести пальцами вдоль поверхности или поперёк неё. Меняйте направление и замечайте разницу ощущений.",
    material: "Матовый силикон",
    tip: "Попробуйте медленное движение от одного края к другому. Скорость выбираете вы.",
    image: "Рельефная поверхность с мягкими параллельными рёбрами",
  },
  slider: {
    title: "Найти своё движение",
    gesture: "Перемещать · Повторять",
    description:
      "Ползунок движется по короткой направляющей. Простая траектория позволяет повторять знакомое движение и выбирать удобный темп.",
    material: "Деревянная вставка, матовый захват",
    tip: "Проведите ползунок от края к краю без спешки. Усилие и плавность хода нужно подобрать на прототипе.",
    image: "Круглый ползунок в горизонтальной направляющей на деревянной вставке",
  },
  roller: {
    title: "Задать свой ритм",
    gesture: "Вращать · Перекатывать",
    description:
      "Рельефный валик вращается на оси между двумя опорами. Касайтесь его пальцами и меняйте направление, ориентируясь на собственный комфорт.",
    material: "Силиконовый валик, деревянные опоры",
    tip: "Начните с лёгкого касания. Поверхность должна двигаться плавно, не защемляя кожу.",
    image: "Ребристый зелёный валик между двумя деревянными опорами",
  },
  soft: {
    title: "Почувствовать отклик",
    gesture: "Нажимать · Отпускать",
    description:
      "Податливая округлая поверхность отвечает на мягкое нажатие. Можно замечать, как меняется ощущение при лёгком давлении и отпускании.",
    material: "Мягкая силиконовая оболочка",
    tip: "Начните с небольшого давления. Если ощущение неприятно, выберите другой модуль.",
    image: "Упругий персиковый купол на сменной кассете",
  },
};
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const art = document.querySelector("#module-art");
function selectModule(tab) {
  const key = tab.dataset.module;
  const selected = modules[key];
  tabs.forEach((item) => {
    item.setAttribute("aria-selected", String(item === tab));
    item.tabIndex = item === tab ? 0 : -1;
  });
  art.dataset.module = key;
  art.setAttribute("aria-label", selected.image);
  document.querySelector("#module-panel").setAttribute("aria-labelledby", tab.id);
  ["title", "gesture", "description", "material", "tip"].forEach((field) => {
    document.querySelector(`#module-${field}`).textContent = selected[field];
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectModule(tab));
  tab.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectModule(tabs[next]);
      tabs[next].focus();
    }
  });
});

const timerDisplay = document.querySelector("#timer");
const startButton = document.querySelector("#timer-start");
const timerStatus = document.querySelector("#timer-status");
let remaining = 60;
let deadline = 0;
let interval = null;
function renderTime() {
  timerDisplay.textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
}
function stopInterval() {
  clearInterval(interval);
  interval = null;
}
function tick() {
  remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  renderTime();
  if (remaining === 0) {
    stopInterval();
    startButton.innerHTML = "Ещё одна пауза <span>↗</span>";
    timerStatus.textContent = "Минута завершилась. Возвращайтесь к делам в своём темпе.";
  }
}
startButton.addEventListener("click", () => {
  if (interval !== null) {
    remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    stopInterval();
    renderTime();
    startButton.innerHTML = "Продолжить <span>↗</span>";
    timerStatus.textContent = "Таймер остановлен. Продолжайте, когда захотите.";
    return;
  }
  if (remaining === 0) remaining = 60;
  deadline = Date.now() + remaining * 1000;
  startButton.innerHTML = "Остановить <span>Ⅱ</span>";
  timerStatus.textContent = "Замечайте ощущения в руках. Не нужно спешить.";
  tick();
  interval = setInterval(tick, 200);
});
document.querySelector("#timer-reset").addEventListener("click", () => {
  stopInterval();
  remaining = 60;
  renderTime();
  startButton.innerHTML = "Начать паузу <span>↗</span>";
  timerStatus.textContent = "Без звука и уведомлений.";
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && interval !== null) tick();
});
