// ============================================================
//  SỬA NỘI DUNG Ở ĐÂY — toàn bộ website lấy dữ liệu từ file này
//  (Dữ liệu dưới đây là MẪU, thay bằng thành tích thật của bạn)
//
//  Ảnh: bỏ file vào thư mục images/ rồi ghi đường dẫn, ví dụ "images/avatar.jpg".
//       Để trống "" thì web tự hiện chữ cái đầu / ẩn ảnh.
// ============================================================
window.PROFILE = {
  name: "Chus",
  avatar: "", // ví dụ: "images/avatar.jpg"
  role: "Developer · Học sinh / Sinh viên · Người thích thử thách",
  tagline: "Mình biến những đêm thức trắng thành huy chương, chứng chỉ và những dự án có thật.",
  location: "Việt Nam",

  keywords: [
    "Giải Nhất", "Hackathon", "IELTS 7.5", "Học bổng",
    "Open Source", "Top 1%", "Olympic Tin học", "AWS Certified",
  ],

  stats: [
    { value: 27, suffix: "+", label: "Giải thưởng" },
    { value: 12, suffix: "", label: "Chứng chỉ" },
    { value: 40, suffix: "+", label: "Dự án hoàn thành" },
    { value: 5, suffix: " năm", label: "Theo đuổi đam mê" },
  ],

  featured: {
    badge: "Thành tích nổi bật nhất",
    title: "Giải Nhất Hackathon Quốc gia",
    year: "2025",
    desc: "Dẫn dắt đội 4 người xây dựng ứng dụng hỗ trợ nông dân dự báo sâu bệnh bằng AI trong 48 giờ, vượt qua hơn 300 đội thi trên toàn quốc.",
    points: [
      "300+ đội tham gia",
      "48 giờ liên tục",
      "Đội trưởng",
    ],
  },

  // tag nên dùng một trong: Cuộc thi · Học bổng · Chứng chỉ · Học tập · Dự án (để có icon + màu đúng)
  timeline: [
    { year: "2025", title: "Giải Nhất Hackathon Quốc gia", org: "Bộ KH&CN", desc: "Ứng dụng AI dự báo sâu bệnh cây trồng.", tag: "Cuộc thi" },
    { year: "2025", title: "Học bổng toàn phần", org: "Quỹ Học bổng ABC", desc: "Học bổng 100% học phí cho thành tích học tập xuất sắc.", tag: "Học bổng" },
    { year: "2024", title: "Huy chương Bạc Olympic Tin học", org: "Hội Tin học Việt Nam", desc: "Khối chuyên tin, vòng chung kết toàn quốc.", tag: "Cuộc thi" },
    { year: "2024", title: "IELTS 7.5", org: "British Council", desc: "Reading 8.5 · Listening 8.0 · Writing 6.5 · Speaking 7.0", tag: "Chứng chỉ" },
    { year: "2023", title: "Giải Nhì Học sinh giỏi cấp Tỉnh", org: "Sở GD&ĐT", desc: "Môn Tin học.", tag: "Học tập" },
    { year: "2022", title: "Dự án mã nguồn mở đầu tiên đạt 1k ⭐", org: "GitHub", desc: "Thư viện tiện ích nhỏ được cộng đồng sử dụng rộng rãi.", tag: "Dự án" },
  ],

  // category nên dùng: Công nghệ · Ngoại ngữ · Hoạt động
  // image: ảnh chứng chỉ (bấm vào thẻ để phóng to). Để "" nếu chưa có.
  certificates: [
    { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2025", category: "Công nghệ", image: "images/certs/sample-1.svg" },
    { title: "IELTS Academic 7.5", issuer: "British Council", year: "2024", category: "Ngoại ngữ", image: "images/certs/sample-2.svg" },
    { title: "Google Data Analytics", issuer: "Google / Coursera", year: "2024", category: "Công nghệ", image: "" },
    { title: "Meta Front-End Developer", issuer: "Meta / Coursera", year: "2023", category: "Công nghệ", image: "" },
    { title: "Chứng nhận Tình nguyện viên xuất sắc", issuer: "Đoàn Thanh niên", year: "2023", category: "Hoạt động", image: "" },
    { title: "Kỹ năng Lãnh đạo trẻ", issuer: "Trung tâm Kỹ năng XYZ", year: "2022", category: "Hoạt động", image: "" },
  ],

  skills: [
    { name: "JavaScript / TypeScript", level: 92 },
    { name: "Thuật toán & Cấu trúc dữ liệu", level: 88 },
    { name: "Python / AI", level: 80 },
    { name: "Thiết kế UI/UX", level: 72 },
    { name: "Thuyết trình & Lãnh đạo", level: 85 },
  ],
};
