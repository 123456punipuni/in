(function () {
  "use strict";

  var KEY = "nekomemo.text";
  var memo = document.getElementById("memo");
  var count = document.getElementById("count");
  var clear = document.getElementById("clear");

  function read(key) {
    try {
      return localStorage.getItem(key) || "";
    } catch (e) {
      return "";
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* 保存できない環境ではそのまま入力だけ続けられるようにする */
    }
  }

  function update() {
    var len = memo.value.length;
    count.textContent = len + " 文字";
    write(KEY, memo.value);
  }

  memo.value = read(KEY);
  update();

  memo.addEventListener("input", update);

  clear.addEventListener("click", function () {
    if (memo.value === "" || window.confirm("メモを消しますか？")) {
      memo.value = "";
      update();
      memo.focus();
    }
  });
})();
