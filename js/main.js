(function () {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 500), { passive:true });
    backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));
  }

  document.querySelectorAll(".faq-item button").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.querySelector("span").textContent = open ? "−" : "+";
    });
  });

  document.querySelectorAll('a[href="#top"]').forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top:0, behavior:"smooth" });
  }));

  const typingText = document.querySelector("#typing-text");
  if (typingText) {
    const words = ["Web Developer", "UI Designer", "Problem Solver"];
    let wordIndex = 0, charIndex = words[0].length, deleting = true;
    function type() {
      const word = words[wordIndex];
      typingText.textContent = word.slice(0, charIndex);
      if (deleting) {
        charIndex--;
        if (charIndex < 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          charIndex = 0;
        }
      } else {
        charIndex++;
        if (charIndex > words[wordIndex].length) {
          deleting = true;
          setTimeout(type, 1400);
          return;
        }
      }
      setTimeout(type, deleting ? 55 : 85);
    }
    setTimeout(type, 1400);
  }
})();
