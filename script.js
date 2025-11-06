// Bạn có thể thêm các chức năng JavaScript tại đây nếu cần, ví dụ như thêm hiệu ứng khi người dùng click vào hình ảnh.
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', () => {
        console.log("Đã click vào trò chơi!");
    });
});
