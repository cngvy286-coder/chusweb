# Roadmap — Website thành tích cá nhân

Trạng thái: ✅ xong · 🔄 đang làm · ⬜ chưa làm
Link: https://cngvy286-coder.github.io/chusweb/

## Giai đoạn 1 — Nền tảng ✅
- ✅ Cấu trúc project tĩnh (HTML/CSS/JS, không cần build, chạy thẳng trên Laragon)
- ✅ Tách nội dung ra `js/data.js` — sửa thành tích ở một chỗ duy nhất
- ✅ Tích hợp thư viện Motion (motion.dev) qua CDN

## Giai đoạn 2 — Bản thiết kế đầu (nền tối, editorial) ✅ → đã thay thế
- ✅ Làm xong, nhưng bị chê xấu → làm lại toàn bộ ở Giai đoạn 6

## Giai đoạn 3 — Đưa lên GitHub ✅
- ✅ Repo public: https://github.com/cngvy286-coder/chusweb
- ✅ Bật GitHub Pages (tự cập nhật mỗi lần push lên `main`)

## Giai đoạn 4 — Thiết kế lại: trắng · xanh · đỏ · vàng ✅
- ✅ Nền trắng; xanh = màu chính (nút, link, nhấn mạnh), đỏ & vàng = điểm nhấn
- ✅ Màu gán nhất quán theo nhóm: cùng loại (Cuộc thi, Chứng chỉ...) luôn cùng màu
- ✅ Font Be Vietnam Pro, cỡ chữ vừa phải (H1 tối đa ~52px, H2 ~34px)
- ✅ Khung nội dung 1160px, thang khoảng cách 8px, bo góc + đổ bóng thống nhất
- ✅ Hero 2 cột: lời chào + CTA | thẻ hồ sơ "Thành tích gần đây" + hình khối 3 màu
- ✅ Các khối: Con số · Thành tích nổi bật · Hành trình · Chứng chỉ (có lọc) · Kỹ năng
- ✅ Bỏ khối Liên hệ + nút Liên hệ (web chỉ để trưng bày, không cần liên hệ)
- ✅ Favicon

## Giai đoạn 5 — Motion ✅
- ✅ Hiện dần nhẹ khi cuộn tới, đếm số, thanh kỹ năng chạy, timeline tự vẽ
- ✅ Hover: thẻ nâng 4px, gạch chân menu, mũi tên nút trượt
- ✅ Tắt hiệu ứng khi người dùng bật "giảm chuyển động"

## Giai đoạn 6 — Responsive ✅
- ✅ Desktop > 1024 · Tablet ≤ 1024 / ≤ 860 · Mobile ≤ 768 · Nhỏ ≤ 560
- ✅ Mobile: menu hamburger (đóng khi bấm link / phím Esc), nút full-width, lưới 1 cột
- ✅ Menu tự sáng mục đang xem khi cuộn
- ✅ Kiểm tra 1440 / 820 / 390px: không lỗi JS, không tràn ngang, menu + bộ lọc hoạt động

## Giai đoạn 7 — Đổi tông màu: trắng · đen · đỏ ✅
- ✅ Đen = màu chính (nút, khối nổi bật), đỏ = điểm nhấn + màu hover, hồng nhạt & xám = phụ
- ✅ Đổi tên biến màu theo vai trò (ink / accent / soft) để sau này đổi màu chỉ cần sửa 1 chỗ

## Giai đoạn 8 — Ảnh, Open Graph, song ngữ ✅
- ✅ Icon SVG một màu thay cho emoji (đồng bộ tông đen–đỏ)
- ✅ Avatar: điền `avatar: "images/avatar.jpg"` trong data.js (để trống → hiện chữ cái đầu)
- ✅ Ảnh chứng chỉ: điền `image` cho từng chứng chỉ → thẻ có ảnh, bấm để phóng to (lightbox, đóng bằng ✕ / Esc / bấm nền)
- ✅ 2 ảnh mẫu trong `images/certs/` (có chữ "ẢNH MẪU") để thấy lightbox hoạt động
- ✅ Open Graph: `og.png` 1200×630 — preview đẹp khi gửi link qua Facebook / Zalo / Messenger
- ✅ Song ngữ VI / EN: nút chuyển trên thanh menu, nhớ lựa chọn cho lần sau
- ✅ data.js hỗ trợ viết `{ vi: "...", en: "..." }` hoặc một chuỗi chung
- ✅ Kiểm thử: đổi ngôn ngữ, mở/đóng lightbox, lọc chứng chỉ — desktop & mobile đều đúng

## Giai đoạn 9 — Dark mode ✅
- ✅ Nút sáng / tối (mặt trời / mặt trăng) trên thanh menu, có chuyển màu mượt
- ✅ Lần đầu vào: tự theo chế độ sáng/tối của máy; đã bấm chọn thì nhớ cho lần sau
- ✅ Không bị chớp trắng khi tải trang ở chế độ tối
- ✅ Tách biến màu theo vai trò (`--bg`, `--surface`, `--on-ink`...) → dark mode chỉ đổi giá trị biến
- ✅ Kiểm thử desktop + mobile: tự nhận chế độ máy, bấm đổi, tải lại vẫn nhớ

## Giai đoạn 10 — Chuyển cảnh mượt ✅
- ✅ Bấm menu: cuộn mượt có gia tốc (Motion), dừng đúng dưới thanh menu, tự dừng nếu người dùng lăn chuột
- ✅ Mở trang: màn che logo ★ trượt lên (~0.9s), chỉ lần đầu mỗi phiên; tự ẩn sau 3s nếu JS lỗi
- ✅ Đổi sáng/tối: màu mới lan theo hình tròn từ nút bấm (View Transitions API)
- ✅ Đổi VI/EN: chữ cũ mờ dần sang chữ mới
- ✅ Trình duyệt cũ / bật "giảm chuyển động": tự dùng cách đơn giản, không lỗi
- ✅ Kiểm thử: vị trí cuộn giữ nguyên khi đổi theme / ngôn ngữ

## Giai đoạn 11 — Tối ưu chất lượng (Lighthouse) ✅
- ✅ Hết nhảy bố cục khi tải trang (CLS 0.83 → 0): nội dung đổ bằng script thường (`js/main.js`), hiệu ứng Motion tách sang module tải sau (`js/motion.js`)
- ✅ Performance mobile ~83, Accessibility / Best Practices / SEO 100
- ✅ Chữ đỏ trên nền hồng đậm hơn cho dễ đọc (đạt chuẩn tương phản)
- ✅ Sửa thứ tự tiêu đề (h1 → h2 → h3) cho trình đọc màn hình
- ✅ Motion bị chặn / mạng lỗi: trang vẫn hiện đầy đủ, chỉ tắt hiệu ứng

## Giai đoạn 12 — Chỉ tiếng Việt ✅
- ✅ Bỏ nút VI/EN và bản tiếng Anh (thay cho song ngữ ở giai đoạn 8)
- ✅ `js/data.js` gọn lại: mỗi chữ chỉ là một chuỗi tiếng Việt

## Giai đoạn 13 — Thông tin thật ✅
- ✅ Giới thiệu: Chu Ngân Vy, sinh viên Trường Đại học Luật TP.HCM
- ✅ Gỡ toàn bộ thành tích, chứng chỉ, kỹ năng mẫu khỏi trang
- ✅ Mục chưa có dữ liệu tự ẩn (cả link trên menu), có dữ liệu thì tự hiện lại
- ✅ Tạo lại `og.png` và tiêu đề trang theo tên thật

## Giai đoạn 14 — Chứng chỉ thật ✅
- ✅ Top 100 MoMo Tech Contest 2026 · Student Track (đội Kỹ Sư Trẻ)
- ✅ Claude Code in Action — Claude Academy (có link xác minh)
- ✅ PDF gốc chuyển sang ảnh JPG để xem trên web, vẫn giữ PDF để tải
- ✅ Thêm link "Xác minh" / "PDF gốc" trên thẻ và trong khung xem ảnh
- ✅ Thêm 2 mốc vào Hành trình; xoá 2 ảnh mẫu

## Tiếp theo ⬜
- ⬜ Thêm chứng chỉ / thành tích mới khi có (bỏ file vào `images/certs/` rồi báo mình)
- ⬜ Ảnh đại diện, kỹ năng (nếu muốn)
