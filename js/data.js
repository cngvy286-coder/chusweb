// ============================================================
//  SỬA NỘI DUNG Ở ĐÂY — toàn bộ website lấy dữ liệu từ file này
//  (Dữ liệu dưới đây là MẪU, thay bằng thành tích thật của bạn)
//
//  Song ngữ: mỗi chữ có thể viết
//    - một chuỗi:        "IELTS 7.5"                 → dùng cho cả 2 ngôn ngữ
//    - hoặc 2 ngôn ngữ:  { vi: "Học bổng", en: "Scholarship" }
//
//  Ảnh: bỏ file vào thư mục images/ rồi ghi đường dẫn, ví dụ "images/avatar.jpg".
//       Để trống "" thì web tự hiện chữ cái đầu / ẩn ảnh.
// ============================================================
window.PROFILE = {
  name: "Chus",
  avatar: "", // ví dụ: "images/avatar.jpg"
  role: { vi: "Developer · Học sinh / Sinh viên · Người thích thử thách", en: "Developer · Student · Challenge seeker" },
  tagline: {
    vi: "Mình biến những đêm thức trắng thành huy chương, chứng chỉ và những dự án có thật.",
    en: "I turn sleepless nights into medals, certificates and real-world projects.",
  },
  location: { vi: "Việt Nam", en: "Vietnam" },

  keywords: [
    { vi: "Giải Nhất", en: "First Prize" }, "Hackathon", "IELTS 7.5", { vi: "Học bổng", en: "Scholarship" },
    "Open Source", "Top 1%", { vi: "Olympic Tin học", en: "Informatics Olympiad" }, "AWS Certified",
  ],

  stats: [
    { value: 27, suffix: "+", label: { vi: "Giải thưởng", en: "Awards" } },
    { value: 12, suffix: "", label: { vi: "Chứng chỉ", en: "Certificates" } },
    { value: 40, suffix: "+", label: { vi: "Dự án hoàn thành", en: "Projects shipped" } },
    { value: 5, suffix: { vi: " năm", en: " yrs" }, label: { vi: "Theo đuổi đam mê", en: "Of dedication" } },
  ],

  featured: {
    badge: { vi: "Thành tích nổi bật nhất", en: "Top achievement" },
    title: { vi: "Giải Nhất Hackathon Quốc gia", en: "1st Prize — National Hackathon" },
    year: "2025",
    desc: {
      vi: "Dẫn dắt đội 4 người xây dựng ứng dụng hỗ trợ nông dân dự báo sâu bệnh bằng AI trong 48 giờ, vượt qua hơn 300 đội thi trên toàn quốc.",
      en: "Led a team of 4 to build an AI app that forecasts crop pests for farmers in 48 hours, beating 300+ teams nationwide.",
    },
    points: [
      { vi: "300+ đội tham gia", en: "300+ teams" },
      { vi: "48 giờ liên tục", en: "48 hours non-stop" },
      { vi: "Đội trưởng", en: "Team lead" },
    ],
  },

  // tag nên dùng một trong: Cuộc thi · Học bổng · Chứng chỉ · Học tập · Dự án (để có icon + màu đúng)
  timeline: [
    { year: "2025", title: { vi: "Giải Nhất Hackathon Quốc gia", en: "1st Prize — National Hackathon" }, org: { vi: "Bộ KH&CN", en: "Ministry of Science & Technology" }, desc: { vi: "Ứng dụng AI dự báo sâu bệnh cây trồng.", en: "AI app forecasting crop pests." }, tag: { vi: "Cuộc thi", en: "Competition" } },
    { year: "2025", title: { vi: "Học bổng toàn phần", en: "Full scholarship" }, org: { vi: "Quỹ Học bổng ABC", en: "ABC Scholarship Fund" }, desc: { vi: "Học bổng 100% học phí cho thành tích học tập xuất sắc.", en: "100% tuition scholarship for academic excellence." }, tag: { vi: "Học bổng", en: "Scholarship" } },
    { year: "2024", title: { vi: "Huy chương Bạc Olympic Tin học", en: "Silver Medal — Informatics Olympiad" }, org: { vi: "Hội Tin học Việt Nam", en: "Vietnam Informatics Association" }, desc: { vi: "Khối chuyên tin, vòng chung kết toàn quốc.", en: "Specialized track, national final round." }, tag: { vi: "Cuộc thi", en: "Competition" } },
    { year: "2024", title: "IELTS 7.5", org: "British Council", desc: "Reading 8.5 · Listening 8.0 · Writing 6.5 · Speaking 7.0", tag: { vi: "Chứng chỉ", en: "Certificate" } },
    { year: "2023", title: { vi: "Giải Nhì Học sinh giỏi cấp Tỉnh", en: "2nd Prize — Provincial Excellent Student" }, org: { vi: "Sở GD&ĐT", en: "Dept. of Education" }, desc: { vi: "Môn Tin học.", en: "Informatics." }, tag: { vi: "Học tập", en: "Academics" } },
    { year: "2022", title: { vi: "Dự án mã nguồn mở đầu tiên đạt 1k ⭐", en: "First open-source project hits 1k ⭐" }, org: "GitHub", desc: { vi: "Thư viện tiện ích nhỏ được cộng đồng sử dụng rộng rãi.", en: "A small utility library widely used by the community." }, tag: { vi: "Dự án", en: "Project" } },
  ],

  // category nên dùng: Công nghệ · Ngoại ngữ · Hoạt động
  // image: ảnh chứng chỉ (bấm vào thẻ để phóng to). Để "" nếu chưa có.
  certificates: [
    { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2025", category: { vi: "Công nghệ", en: "Tech" }, image: "images/certs/sample-1.svg" },
    { title: "IELTS Academic 7.5", issuer: "British Council", year: "2024", category: { vi: "Ngoại ngữ", en: "Languages" }, image: "images/certs/sample-2.svg" },
    { title: "Google Data Analytics", issuer: "Google / Coursera", year: "2024", category: { vi: "Công nghệ", en: "Tech" }, image: "" },
    { title: "Meta Front-End Developer", issuer: "Meta / Coursera", year: "2023", category: { vi: "Công nghệ", en: "Tech" }, image: "" },
    { title: { vi: "Chứng nhận Tình nguyện viên xuất sắc", en: "Outstanding Volunteer Award" }, issuer: { vi: "Đoàn Thanh niên", en: "Youth Union" }, year: "2023", category: { vi: "Hoạt động", en: "Activities" }, image: "" },
    { title: { vi: "Kỹ năng Lãnh đạo trẻ", en: "Young Leadership Skills" }, issuer: { vi: "Trung tâm Kỹ năng XYZ", en: "XYZ Skills Center" }, year: "2022", category: { vi: "Hoạt động", en: "Activities" }, image: "" },
  ],

  skills: [
    { name: "JavaScript / TypeScript", level: 92 },
    { name: { vi: "Thuật toán & Cấu trúc dữ liệu", en: "Algorithms & Data Structures" }, level: 88 },
    { name: "Python / AI", level: 80 },
    { name: { vi: "Thiết kế UI/UX", en: "UI/UX Design" }, level: 72 },
    { name: { vi: "Thuyết trình & Lãnh đạo", en: "Public speaking & Leadership" }, level: 85 },
  ],
};
