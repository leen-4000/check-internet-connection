let title = document.querySelector(".title");
let ul = document.querySelector("ul");
let reload = document.querySelector(".reload");

window.onload = function () {
  if (window.navigator.onLine) {
    online();
  } else {
    offline();
  }
};

window.addEventListener("online", function () {
  online();
});

window.addEventListener("offline", function () {
  offline();
});

reload.onclick = function () {
  window.location.reload();
};

function online() {
  title.innerHTML = "Online NOW";
  title.style.color = "green";
  ul.classList.add("hide");
  reload.classList.add("hide");
  console.log(ul.classList);
  console.log(reload.classList);
}

function offline() {
  title.innerHTML = "Offline NOW";
  title.style.color = "red";
  ul.classList.remove("hide");
  reload.classList.remove("hide");
}
