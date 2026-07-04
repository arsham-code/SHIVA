const btn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const container = document.getElementById("container");

btn.onclick = () => {

  intro.style.opacity = "0";
  setTimeout(() => intro.style.display = "none", 800);

  const total = 1000;
  const els = [];

  // 1️⃣ ساخت 1000 متن
  for (let i = 0; i < total; i++) {
    const el = document.createElement("div");
    el.className = "love";
    el.innerText = "𝐋𝐎𝐕𝐄 𝐘𝐎𝐔";

    el.style.left = Math.random() * window.innerWidth + "px";
    el.style.top = Math.random() * window.innerHeight + "px";

    container.appendChild(el);
    els.push(el);
  }

  // 2️⃣ جمع شدن به قلب
  setTimeout(() => {

    els.forEach((el, i) => {

      const t = (i / total) * Math.PI * 2;

      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t));

      el.style.left = (window.innerWidth / 2 + x * 18) + "px";
      el.style.top = (window.innerHeight / 2 + y * 18) + "px";
      el.style.fontSize = "14px";
    });

  }, 2000);

  // 3️⃣ انفجار
  setTimeout(() => {

    els.forEach(el => {
      el.style.left = (window.innerWidth / 2 + (Math.random() - 0.5) * 1200) + "px";
      el.style.top = (window.innerHeight / 2 + (Math.random() - 0.5) * 800) + "px";
      el.style.opacity = "0";
      el.style.transform = "scale(0.5)";
    });

  }, 6000);

  // 4️⃣ پاکسازی
  setTimeout(() => {
    container.innerHTML = "";
  }, 9000);

};