const boyfriendName = "noval sayang";

const customMessage = `Sayangg, gaa kerasaa ya hitungan jam lagi 2026 akan berakhir, banyaa bangett hall yangg udaa kitaa lewatii dann bebee bersyukur karenaa di antara banyak yaa ceritaa tahunn inii adaa ayangg yangg ikut menjadi bagian dii dalam nyaa🥹🤍

kadangg bebee suka mikir, koo beruntung banget ya bisaa dii pertemukan samaa seseorangg seperti ayangg, seseorang yangg bukann cumann hadirr buatt mengisii harii harii bebee, tapii jugaa selaluu punyaa caraa sederhana buatt bikinn bebee ngerasa dii cintaii, dann dii sayangg dengann begituu tuluss.

bebee nggaa mintaa tahunn depan harus selalu sempurna, bebee cumann mauu berterimaa kasii samaa ayangg karenaa udaa hadirr dan menjadii bagiann palingg indahh dii tahunn inii, bebee berharap kitaa tetap bersama, salingg menggenggam, salingg mempercayai satuu sama lainn, dann teruss cintaa pada orangg yangg samaa🥹🤍`;

document.getElementById("hisName").textContent = boyfriendName;

document.getElementById("letterText").textContent = customMessage;

document.getElementById("today").textContent =
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());

// Tombol sayang
const loveButton = document.getElementById("loveButton");
const loveMessage = document.getElementById("loveMessage");

loveButton.addEventListener("click", () => {
  loveMessage.textContent =
    "Yieeyyyy! bebee juga sayang ayangg banyak-banyak! ♡";

  loveButton.textContent = "♡ clicked with love ♡";

  document.body.classList.add("celebrate");

  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("span");

    heart.textContent = ["♡", "♥", "✿"][i % 3];

    heart.style.cssText = `
      position: fixed;
      left: ${Math.random() * 100}vw;
      top: ${Math.random() * 80 + 10}vh;
      color: #d98fac;
      font-size: ${18 + Math.random() * 22}px;
      pointer-events: none;
      z-index: 99;
      animation: floatUp 2.4s ease-out forwards;
    `;

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2500);
  }
});