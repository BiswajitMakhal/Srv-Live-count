const inp = document.querySelector("#txtCnt");
const WC = document.querySelector("#wordCount");

inp.addEventListener("input", function () {
  WC.textContent = inp.value.length;
});
