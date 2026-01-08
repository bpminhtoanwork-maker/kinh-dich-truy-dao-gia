let currentNumbers = "";

function pressNum(num) {
    if (currentNumbers.length < 3) {
        currentNumbers += num;
        document.getElementById('number-display').innerText = currentNumbers.padEnd(3, '-');
        
        // Rung nhẹ khi chạm số
        if (navigator.vibrate) navigator.vibrate(20);
    }
}

function clearNum() {
    currentNumbers = "";
    document.getElementById('number-display').innerText = "---";
}

function luanQue() {
    if (currentNumbers.length < 3) {
        alert("Hãy chọn đủ 3 chữ số để lập quẻ!");
        return;
    }

    // Thuật toán lấy quẻ dựa trên 3 số đã chọn
    const s1 = parseInt(currentNumbers[0]);
    const s2 = parseInt(currentNumbers[1]);
    const s3 = parseInt(currentNumbers[2]);

    // Thượng quái = s1 + s2 | Hạ quái = s2 + s3
    const thuongIdx = (s1 + s2) % 8;
    const haIdx = (s2 + s3) % 8;

    // Hiển thị kết quả (Dùng bộ tên quẻ mangTenQue ở phía trên)
    const tenQue = mangTenQue[thuongIdx][haIdx];
    
    // Gọi hàm hiển thị đã viết ở phản hồi trước...
    renderResult(tenQue); 
}