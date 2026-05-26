// Lấy danh sách từ bộ nhớ trình duyệt
const getUsers = () => JSON.parse(localStorage.getItem('users') || '[]');

// Thêm người dùng mới
function addUser(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
}

// Xóa người dùng
function deleteUser(index) {
    const users = getUsers();
    users.splice(index, 1);
    localStorage.setItem('users', JSON.stringify(users));
    location.reload();
}