# Roadmap — Website thành tích cá nhân

Trạng thái: ✅ xong · 🔄 đang làm · ⬜ chưa làm

## Giai đoạn 1 — Nền tảng ✅
- ✅ Cấu trúc project tĩnh (HTML/CSS/JS, không cần build, chạy thẳng trên Laragon)
- ✅ Tách nội dung ra `js/data.js` — sửa thành tích ở một chỗ duy nhất
- ✅ Tích hợp thư viện Motion (motion.dev) qua CDN

## Giai đoạn 2 — Thiết kế editorial ✅
- ✅ Design tokens: màu, font (Fraunces + Be Vietnam Pro, hỗ trợ tiếng Việt), thang spacing 4px
- ✅ Lưới 12 cột, header section có đánh số (01 — 04), đường kẻ hairline tạo nhịp
- ✅ Hero kiểu "bìa tạp chí": meta row, tên cỡ lớn, hàng mô tả + CTA
- ✅ Các section: Con số · Thành tích nổi bật · Hành trình · Chứng chỉ · Kỹ năng · Liên hệ

## Giai đoạn 3 — Motion ✅
- ✅ Intro: chữ tên trồi lên theo stagger (không blur)
- ✅ Scroll: thanh tiến trình, parallax nhẹ ở hero, đường timeline tự vẽ theo cuộn
- ✅ InView: các khối hiện dần, đếm số, thanh kỹ năng chạy
- ✅ Hover tinh tế: nút hút nhẹ (~6px), thẻ nâng 6px, gạch chân link, chấm timeline
- ✅ Bộ lọc chứng chỉ có chuyển cảnh
- ✅ Tôn trọng `prefers-reduced-motion`; không chớp nháy, không lạm dụng blur

## Giai đoạn 4 — Responsive & kiểm thử ✅
- ✅ Breakpoint: desktop (>1024) · tablet (≤1024) · mobile (≤720) · nhỏ (≤420)
- ✅ Chụp kiểm tra 1440 / 820 / 390px — không lỗi JS, không tràn ngang
- ✅ Sửa huy chương đè chữ, tiêu đề section xuống dòng sai

## Giai đoạn 5 — Đưa lên GitHub ✅
- ✅ Khởi tạo git, commit đầu tiên, tạo repo và push (đã chuyển sang public)

## Tiếp theo (gợi ý) ⬜
- ⬜ Thay dữ liệu mẫu trong `js/data.js` bằng thành tích thật
- ⬜ Thêm ảnh: avatar, ảnh giấy chứng nhận / huy chương (kèm lightbox)
- ⬜ Favicon + ảnh preview khi chia sẻ link (Open Graph)
- ✅ Bật GitHub Pages: https://cngvy286-coder.github.io/chusweb/
- ⬜ Song ngữ Việt / Anh
