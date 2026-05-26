// Hàm lưu dữ liệu vào trình duyệt
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Hàm lấy dữ liệu
function getData(key) {
    return JSON.parse(localStorage.getItem(key) || '[]');
}

// Hàm thông báo đơn giản
function notify(msg) { alert(msg); }