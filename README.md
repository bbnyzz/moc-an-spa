# Mộc An Spa

React + Vite + Express. Phiên bản đổi nhận diện từ An Nhiên Spa. Tài khoản mặc định và biến môi trường ADMIN_EMAIL, ADMIN_PASSWORD, STAFF_EMAIL, STAFF_PASSWORD giữ nguyên. Không đưa mật khẩu hoặc khóa bí mật vào GitHub.

## Chạy local
Node.js 22.12 trở lên. Sao chép .env.example thành .env, đặt AUTH_SECRET riêng, giữ nguyên thông tin đăng nhập hiện có. Chạy `npm install`, `npm run dev`. Truy cập http://localhost:3000. Nếu không cấu hình Supabase, dữ liệu local lưu trong data/.

## Vercel + Supabase
1. Giải nén ZIP. Đưa toàn bộ nội dung (bao gồm src/, api/, public/) lên GitHub. Root Directory phải chứa package.json và src/main.tsx.
2. Tạo project Supabase. Trong SQL Editor chạy toàn bộ supabase.sql.
3. Trong Vercel, import repository, Framework Vite, Node 22.x, Build Command npm run build, Output Directory dist. Để Vercel tự cài dependencies theo bun.lock hoặc chọn bun install.
4. Settings > Environment Variables: SUPABASE_URL (Project URL), SUPABASE_SERVICE_ROLE_KEY (service_role key), AUTH_SECRET (chuỗi ngẫu nhiên dài, không dùng giá trị mẫu), các biến tài khoản ADMIN_EMAIL, ADMIN_PASSWORD, STAFF_EMAIL, STAFF_PASSWORD nếu đã tùy chỉnh. Nếu dùng ADMIN_JWT_SECRET, đặt giá trị bí mật ổn định thay cho AUTH_SECRET. Không dùng tiền tố VITE_ cho các khóa bí mật. Redeploy.
5. Kiểm tra /api/health, đăng nhập, tạo lịch hẹn, tải lại trang và kiểm tra lịch ở Admin. Thử trên hai trình duyệt. Database lưu snapshot JSONB có revision để phát hiện ghi đồng thời; phù hợp quy mô đồ án, chưa phải schema nghiệp vụ tối ưu cho sản xuất.

## Giới hạn
- Không có dữ liệu tài khoản được tạo trên website cũ nếu không có bản sao database. Không ghi đè database hiện hữu; dùng project Supabase mới hoặc nhập dữ liệu có kiểm soát.
- Thanh toán COD và đối soát cọc/hoàn tiền thủ công; chưa có cổng thanh toán tự động.
- Hình ảnh được cắt và chỉnh màu từ ảnh gốc, không phải ảnh chụp mới. Địa chỉ, số điện thoại, giá và nội dung dịch vụ cần xác minh trước khi kinh doanh; contact@mocan.example là địa chỉ giữ chỗ.
- Chưa kiểm thử build đầy đủ hoặc triển khai Vercel/Supabase thực tế trong môi trường này. Không coi đây là bản đã nghiệm thu sản xuất.
