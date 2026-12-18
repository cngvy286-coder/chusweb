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
  timeline: [
    { year: "2026", title: "Top 100 MoMo Tech Contest 2026", org: "MoMo · Tech Day 2026", desc: "Bảng Student Track, thành viên đội Kỹ Sư Trẻ.", tag: "Cuộc thi" },
    { year: "2026", title: "Hoàn thành khoá Claude Code in Action", org: "Claude Academy", desc: "Huy hiệu hoàn thành khoá học.", tag: "Chứng chỉ" },
  ],

  // category nên dùng: Cuộc thi · Công nghệ · Ngoại ngữ · Hoạt động
  // image: ảnh chứng chỉ (bấm vào để phóng to). Để "" nếu chưa có.
  // file: file PDF gốc (không bắt buộc) · verify: link xác minh (không bắt buộc)
  // Ví dụ: { title: "Tên chứng chỉ", issuer: "Nơi cấp", year: "2025", category: "Ngoại ngữ", image: "images/certs/ten-file.jpg" },
  certificates: [
    {
      title: "Top 100 MoMo Tech Contest 2026 · Student Track",
      issuer: "MoMo · Tech Day 2026",
      year: "2026",
      category: "Cuộc thi",
      image: "images/certs/momo-tech-contest-2026.jpg",
      file: "images/certs/momo-tech-contest-2026.pdf",
    },
    {
      title: "Claude Code in Action",
      issuer: "Claude Academy",
      year: "2026",
      category: "Công nghệ",
      image: "images/certs/claude-code-in-action.jpg",
      file: "images/certs/claude-code-in-action.pdf",
      verify: "https://academy.claude.com/verify/51f9045ce97991e9612418efe6821bbd",
    },
  ],

  // Ví dụ: { name: "Tên kỹ năng", level: 80 },
  skills: [],
};
