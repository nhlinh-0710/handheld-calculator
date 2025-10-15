# 🧮 Handheld Calculator

Một **máy tính cầm tay** đơn giản, được viết bằng **HTML, CSS, JavaScript**, đóng gói bằng **Docker**.  
Dự án này được tạo nhằm mục đích học tập, trình diễn kỹ năng lập trình frontend cơ bản và triển khai ứng dụng web bằng Docker.

---

## 🚀 Demo giao diện

<img width="829" height="788" alt="image" src="https://github.com/user-attachments/assets/05594ccd-9578-495a-bd04-43696b770d6a" />


---

## 🧱 Công nghệ sử dụng

| Công nghệ | Mô tả |
|------------|--------|
| **HTML5** | 
| **CSS3** | 
| **JavaScript (ES6)** |
| **Nginx + Docker** | 

---

## 📂 Cấu trúc thư mục
handheld-calculator/
├── src/
│ ├── index.html
│ ├── style.css
│ └── script.js
├── Dockerfile
└── README.md

## 🧩 Cách chạy dự án
# Bước 1: Build image
docker build -t calculator-app .

# Bước 2: Chạy container
docker run -d -p 8080:80 calculator-app

# Bước 3: Mở trình duyệt
start http://localhost:8080



🧑‍💻 Tác giả

👤 Ngô Châu Nhật Linh
📧 Email: linh01695025829@gmail.com

🌐 GitHub: @nhlinh-0710

⭐ Góp ý & Đóng góp

Nếu bạn muốn đóng góp tính năng mới (như thêm phép tính nâng cao, chế độ khoa học, giao diện tối,...):

Fork repo

Tạo nhánh mới: feature/ten-tinh-nang

Commit & push thay đổi

Tạo Pull Request
