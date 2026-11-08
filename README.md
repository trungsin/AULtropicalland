# AULtropicalland

Website công ty A.U.L Tropical Land — https://aultropicalland.vn

- `frontend/` — Vite + React + TypeScript + Tailwind + shadcn/ui (bản clone giao diện Lovable, ghi chú trong `frontend/CLONE-NOTES.md`)
- `backend/` — Express + MongoDB (API dưới `/api/*`)
- `deploy/nginx/` — cấu hình nginx trên VPS, `scripts/deploy-vps.sh` — script triển khai
- Chi tiết hạ tầng, biến môi trường, migration: [`docs/deployment.md`](docs/deployment.md)

## Đăng nhập trang quản trị (Admin)

1. Mở **https://aultropicalland.vn/auth** (hoặc vào `/admin`, chưa đăng nhập sẽ tự chuyển về `/auth`).
2. Ở tab **Sign In**, nhập:
   - **Email:** giá trị `ADMIN_EMAIL` trên server (mặc định `admin@aultropicalland.vn`)
   - **Password:** giá trị `ADMIN_PASSWORD` trên server
3. Bấm **Sign In**, hệ thống chuyển tới **Admin Dashboard** (`/admin`).

Chỉ có **một** tài khoản admin, cấu hình bằng biến môi trường. Tab **Sign Up** chỉ để giữ giao diện; server từ chối đăng ký (thông báo "Đăng ký tài khoản đã bị tắt").

### Lấy email / mật khẩu admin

Mật khẩu **không** lưu trong Git. Nó nằm trong file `/opt/aultropicalland/.env` trên VPS (quyền 600, tạo ngẫu nhiên ở lần deploy đầu tiên). Người có quyền SSH chạy:

```bash
ssh leesun-vps "grep -E '^ADMIN_(EMAIL|PASSWORD)=' /opt/aultropicalland/.env"
```

(`leesun-vps` là alias trong `~/.ssh/config`: root@103.57.220.190, port 24700, đăng nhập bằng SSH key; VPS đã tắt đăng nhập bằng mật khẩu.)

### Đổi mật khẩu hoặc email admin

```bash
ssh leesun-vps
cd /opt/aultropicalland
nano .env                         # sửa ADMIN_PASSWORD=... (và/hoặc ADMIN_EMAIL=...)
docker compose up -d backend      # tạo lại container backend để nhận giá trị mới
```

Nên dùng mật khẩu dài, ngẫu nhiên, ví dụ: `openssl rand -base64 18`. Phiên đang đăng nhập vẫn còn hiệu lực đến khi hết hạn; muốn đăng xuất tất cả ngay thì đổi luôn `ADMIN_TOKEN_SECRET` (ví dụ `openssl rand -hex 32`) rồi chạy lại lệnh `docker compose up -d backend`.

### Phiên đăng nhập

- Phiên có hiệu lực **12 giờ**. Hết hạn, hệ thống tự đưa về `/auth` để đăng nhập lại.
- Nút **Đăng xuất** nằm trên Admin Dashboard.
- Quên mật khẩu: không có chức năng "quên mật khẩu" — xem lại `.env` như hướng dẫn ở trên, hoặc đặt mật khẩu mới.

### Các mục trong trang quản trị

| Đường dẫn | Chức năng |
|---|---|
| `/admin` | Dashboard: thống kê và danh sách yêu cầu tư vấn từ form Liên hệ, đổi trạng thái (New / Contacted / In Progress / Completed) |
| `/admin/projects` | Quản lý dự án: thêm/sửa/xóa, upload ảnh chính + thư viện ảnh (≤ 10 MB/ảnh), trạng thái **Draft/Published**, đánh dấu nổi bật (hiện ở Trang chủ) |
| `/admin/posts` | Quản lý tin tức: thêm/sửa/xóa bài viết, upload ảnh bìa + thư viện ảnh, liên kết dự án, phân loại và trạng thái **Draft/Published** (hiển thị ở `/tin-tuc`) |
| `/admin/services` | Quản lý dịch vụ: tiêu đề, mô tả, tính năng, icon, thứ tự, bật/tắt hiển thị |
| `/admin/content` | Nội dung các trang: Trang Chủ, Về Chúng Tôi, Câu Chuyện, Giá Trị, BIM, Đội Ngũ (có upload ảnh), Liên Hệ |
| `/admin/settings` | Email nhận thông báo khi có yêu cầu tư vấn mới, tùy chọn email |

Lưu ý:
- Dự án ở trạng thái **Draft** không hiển thị ngoài website. Muốn hiện thì sửa dự án, đổi sang **Published**.
- Email thông báo chỉ được gửi khi đã cấu hình SMTP trong `.env` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`) và bật thông báo ở `/admin/settings`.

## Chạy local (dev)

Cần Node 20+ và MongoDB.

```bash
# Backend (cổng 5055 — trên macOS cổng 5000 bị AirPlay chiếm)
cd backend && npm ci
PORT=5055 ATLAS_URI=mongodb://127.0.0.1:27017/aul_dev \
ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=dev-password \
ADMIN_TOKEN_SECRET=$(openssl rand -hex 32) UPLOAD_DIR=/tmp/aul-uploads \
node server.js

# Frontend
cd frontend && npm ci
echo 'VITE_API_URL=http://127.0.0.1:5055' > .env.development.local
npm run dev
```

Đăng nhập admin local tại `http://localhost:5173/auth` bằng `ADMIN_EMAIL` / `ADMIN_PASSWORD` đã đặt ở trên.

Kiểm tra: `cd frontend && npm run typecheck && npm run lint && npm test && npm run build`; backend: `cd backend && TEST_MONGO_URI=mongodb://127.0.0.1:27017/aul_test npm test`.

## Triển khai

```bash
./scripts/deploy-vps.sh
```

Script build frontend trên máy local, đồng bộ lên `/opt/aultropicalland` và chạy `docker compose up -d --build`. Không ghi đè `.env` đã có trên server. Xem thêm [`docs/deployment.md`](docs/deployment.md).
