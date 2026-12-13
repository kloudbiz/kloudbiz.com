document.documentElement.classList.add("js");
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
const form = document.querySelector("#enquiry");
if (form) {
  const answer = document.querySelector("#captcha-answer");
  const question = document.querySelector("#captcha-question");
  let expectedSum;
  function changeQuestion() {
    const first = 2 + Math.floor(Math.random() * 8);
    let second = 1 + Math.floor(Math.random() * 9);
    if (first + second === expectedSum) second = (second % 9) + 1;
    expectedSum = first + second;
    question.textContent = `What is ${first} plus ${second}?`;
    answer.value = "";
    answer.setCustomValidity("");
  }
  changeQuestion();
  document.querySelector("#captcha").hidden = false;
  form.querySelector('[type="submit"]').disabled = false;
  document.querySelector("#new-question").addEventListener("click", () => {
    changeQuestion();
    answer.focus();
  });
  answer.addEventListener("input", () => answer.setCustomValidity(""));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (answer.value.trim() !== String(expectedSum)) {
      answer.setCustomValidity(
        "Check your answer or try a different question.",
      );
      answer.reportValidity();
      return;
    }
    changeQuestion();
    const data = new FormData(form);
    const subject = "Sports valuation enquiry — " + data.get("club");
    const body = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Organisation: " + data.get("club"),
      "Sport: " + data.get("sport"),
      "",
      data.get("details"),
    ].join("\r\n");
    window.location.href =
      "mailto:info@kloudbiz.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    document.querySelector("#formstatus").textContent =
      "Send the draft from your email app. If it didn’t open, email info@kloudbiz.com directly.";
  });
}
