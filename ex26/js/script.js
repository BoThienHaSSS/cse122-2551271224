const form = document.getElementById('frmClb');
const result = document.getElementById('ketQua');

form.addEventListener('submit', (e) => {
  // Chặn tải lại trang
  e.preventDefault();

  // Dừng lại nếu còn trường bắt buộc chưa hợp lệ
  if (!form.checkValidity()) {
    result.classList.add('d-none');
    return;
  }

  const fullName = document.getElementById('hoTen').value.trim();
  const studentId = document.getElementById('maSv').value.trim();
  const className = document.getElementById('lop').value;
  const skill = form.querySelector('input[name="kn"]:checked').value;

  // Dùng textContent để nội dung người dùng nhập không bị chạy như mã HTML
  result.textContent = `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skill}`;
  result.classList.remove('d-none');
});

// Bấm "Nhập lại": ẩn hộp thông báo
form.addEventListener('reset', () => {
  result.classList.add('d-none');
});
