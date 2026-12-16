const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

congGat.addEventListener("click", function () {
  // Thêm hoặc bỏ class "toi" trên <body>
  const laToi = document.body.classList.toggle("toi");

  congGat.setAttribute("aria-checked", laToi);
  trangThai.textContent = laToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG.";
});
