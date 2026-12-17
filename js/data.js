// ============================================================
//  SỬA NỘI DUNG Ở ĐÂY — toàn bộ website lấy dữ liệu từ file này
//
//  Mục nào để trống ([] hoặc null) thì web tự ẩn mục đó, kể cả link trên menu.
//  Thêm dữ liệu vào là mục tự hiện lại. Cách viết: xem dòng "Ví dụ" ở từng mục.
//
//  Ảnh: bỏ file vào thư mục images/ rồi ghi đường dẫn, ví dụ "images/avatar.jpg".
//       Để trống "" thì web tự hiện chữ cái đầu / ẩn ảnh.
// ============================================================
window.PROFILE = {
  name: "Chu Ngân Vy",
  avatar: "", // ví dụ: "images/avatar.jpg"
  role: "Sinh viên Trường Đại học Luật TP.HCM",
  tagline: "Đây là nơi mình lưu lại thành tích, chứng chỉ và những cột mốc trên hành trình học tập.",
  location: "", // nơi ở, để trống thì không hiện

  // Thẻ giới thiệu ở đầu trang (hiện khi chưa có mục "timeline")
  about: [
    { label: "Hiện tại", value: "Sinh viên", icon: "Học bổng" },
    { label: "Trường", value: "Đại học Luật TP.HCM", icon: "Học tập" },
  ],

  // Ví dụ: ["Từ khoá 1", "Từ khoá 2"]
  keywords: [],

  // Ví dụ: { value: 3, suffix: "+", label: "Giải thưởng" },
  stats: [],

  // Ví dụ: { badge: "Thành tích nổi bật nhất", title: "Tên thành tích", year: "2025", desc: "Mô tả ngắn", points: ["Ý 1", "Ý 2"] }
  featured: null,

  // tag nên dùng một trong: Cuộc thi · Học bổng · Chứng chỉ · Học tập · Dự án (để có icon + màu đúng)
  // Ví dụ: { year: "2025", title: "Tên thành tích", org: "Đơn vị tổ chức", desc: "Mô tả ngắn", tag: "Cuộc thi" },
  timeline: [],

  // category nên dùng: Công nghệ · Ngoại ngữ · Hoạt động
  // image: ảnh chứng chỉ (bấm vào để phóng to). Để "" nếu chưa có.
  // Ví dụ: { title: "Tên chứng chỉ", issuer: "Nơi cấp", year: "2025", category: "Ngoại ngữ", image: "images/certs/ten-file.jpg" },
  certificates: [],

  // Ví dụ: { name: "Tên kỹ năng", level: 80 },
  skills: [],
};
