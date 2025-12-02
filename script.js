// GSAP animation

gsap.from(".contact", { duration: 1.2, y: "-50vh", ease: "bounce" });

const timeline = gsap.timeline({ defaults: { duration: 1 } });

timeline
  .from("#arrow", { delay: 0.5, duration: 1.5, x: "-100vw", rotation: -2500 })
  .from("h3", { duration: 1.5, x: "150%" })
  .to("h3", { x: "150%" })
  .to("#arrow", { x: "100vw", rotation: -2500 })
  .fromTo(".work", { opacity: 0 }, { opacity: 1 });

//vanilla
let emailIcon = document.querySelector("#emailIcon");
let copyMessage = document.querySelector("#copyMessage");
let copiedMessage = document.querySelector("#copiedMessage");

emailIcon.addEventListener("mouseover", copyMessageDisplay);
emailIcon.addEventListener("mouseout", deleteMessageDisplay);
emailIcon.addEventListener("click", copyToClipboard);

function copyMessageDisplay() {
  copyMessage.style.display = "inline-block";
}
function deleteMessageDisplay() {
  copyMessage.style.display = "none";
}
function copyToClipboard() {
  var copyText = "hidenadeluca@gmail.com";
  navigator.clipboard.writeText(copyText);
  copyMessage.style.display = "none";
  copiedMessage.style.display = "inline-block";
  setTimeout(function () {
    copiedMessage.style.display = "none";
  }, 1000);
}
