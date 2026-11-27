export type Language = 'vi' | 'en';

export type ProjectCategory = 'all' | 'webapp' | 'design' | 'research';

export interface BilingualText {
  vi: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: BilingualText;
  year: string;
  title: BilingualText;
  subtitle: BilingualText;
  image: string;
  imageAlt: BilingualText;
  accentColor: 'cobalt' | 'yellow' | 'crimson';
  featuredSpan?: boolean;
  stack: string[];
  context: BilingualText;
  role: BilingualText;
  solution: BilingualText;
  results: {
    metric: string;
    label: BilingualText;
  }[];
  highlights: {
    vi: string[];
    en: string[];
  };
  demoUrl: string;
  githubUrl: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: BilingualText;
  subtitle: BilingualText;
  accent: 'cobalt' | 'yellow' | 'crimson';
  items: {
    name: BilingualText;
    detail: BilingualText;
  }[];
}

export interface TimelineItem {
  id: string;
  period: BilingualText;
  type: BilingualText;
  title: BilingualText;
  organization: BilingualText;
  description: BilingualText;
  outcome: BilingualText;
}

export const PERSONAL_INFO = {
  name: 'Lưu Phú An',
  handle: 'luuphuan.ftu',
  email: 'k65.261117350107@ftu.edu.vn',
  location: {
    vi: 'Hà Nội & TP. Hồ Chí Minh, Việt Nam',
    en: 'Hanoi & Ho Chi Minh City, Vietnam',
  },
  university: {
    vi: 'Sinh viên năm 3 Kinh tế đối ngoại — Đại học Ngoại thương (FTU)',
    en: 'Year 3 International Economics — Foreign Trade University (FTU)',
  },
  roles: {
    vi: 'UX/UI Designer · Frontend Developer · Kinh tế đối ngoại FTU',
    en: 'UX/UI Designer · Frontend Developer · International Economics FTU',
  },
  tagline: {
    vi: 'Một tay code được mười app.',
    en: 'One hand codes ten apps.',
  },
  heroPortrait: '/src/assets/images/hero_portrait_popart_1795769195372.jpg',
  githubUrl: 'https://github.com/luuphuan-dev',
  linkedinUrl: 'https://linkedin.com/in/luuphuan-ftu',
  behanceUrl: 'https://behance.net/luuphuan',
};

export const UI_COPY = {
  nav: {
    about: { vi: 'Giới thiệu', en: 'About' },
    projects: { vi: 'Dự án', en: 'Projects' },
    skills: { vi: 'Kỹ năng', en: 'Skills' },
    experience: { vi: 'Kinh nghiệm', en: 'Experience' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
    downloadCv: { vi: 'Tải CV', en: 'Download CV' },
  },
  hero: {
    eyebrow: {
      vi: 'UX/UI DESIGNER · FRONTEND DEVELOPER · FTU K65',
      en: 'UX/UI DESIGNER · FRONTEND DEVELOPER · FTU YEAR 3',
    },
    headlinePrefix: {
      vi: 'Thiết kế táo bạo,',
      en: 'Bold interfaces,',
    },
    headlineAccent: {
      vi: 'một tay code được mười app.',
      en: 'one hand codes ten apps.',
    },
    description: {
      vi: 'Tôi là Lưu Phú An — sinh viên năm 3 Kinh tế đối ngoại tại Đại học Ngoại thương (FTU). Tôi kết hợp tư duy kinh doanh quốc tế, nghiên cứu trải nghiệm người dùng và kỹ thuật Frontend hiện đại để biến ý tưởng thành sản phẩm số chạy mượt từ Figma đến Production.',
      en: 'I am Lưu Phú An — a Year 3 International Economics student at Foreign Trade University (FTU). I blend global trade thinking, UX research, and modern frontend engineering to ship cohesive digital products from Figma to production.',
    },
    ctaPrimary: { vi: 'Xem dự án', en: 'View Projects' },
    ctaSecondary: { vi: 'Liên hệ hợp tác', en: 'Let’s Collaborate' },
    portraitCaption: {
      vi: 'Lưu Phú An · Sinh viên năm 3 FTU',
      en: 'Lưu Phú An · FTU Year 3 Student',
    },
    metrics: [
      {
        value: '10+',
        label: { vi: 'Ứng dụng web tự tay thiết kế & code', en: 'Web apps designed & shipped solo' },
      },
      {
        value: '3.72',
        label: { vi: 'GPA Kinh tế đối ngoại — FTU', en: 'GPA International Economics — FTU' },
      },
      {
        value: '48+',
        label: { vi: 'UI Components chuẩn hóa trong Design System', en: 'Standardized UI System Components' },
      },
      {
        value: '02',
        label: { vi: 'Ngôn ngữ làm việc thành thạo (VI / EN)', en: 'Bilingual working fluency (VI / EN)' },
      },
    ],
  },
  marquee: {
    vi: [
      'UX/UI Design',
      'Frontend Engineering',
      'Kinh tế đối ngoại FTU',
      'Một tay code được mười app',
      'Design Systems',
      'Pop Art Maximalism',
    ],
    en: [
      'UX/UI Design',
      'Frontend Engineering',
      'FTU International Economics',
      'One hand codes ten apps',
      'Design Systems',
      'Pop Art Maximalism',
    ],
  },
  projectsSection: {
    index: '01.',
    title: { vi: 'Dự án nổi bật', en: 'Selected Works' },
    subtitle: {
      vi: 'Tuyển chọn các sản phẩm web app, giao diện và nghiên cứu người dùng gắn liền với thương mại điện tử, logistics, tài chính sinh viên và nghệ thuật thị giác.',
      en: 'Curated web applications, interface systems, and UX research spanning cross-border trade, urban mobility, student fintech, and visual culture.',
    },
    filters: [
      { key: 'all' as ProjectCategory, label: { vi: 'Tất cả', en: 'All' } },
      { key: 'webapp' as ProjectCategory, label: { vi: 'Web App', en: 'Web App' } },
      { key: 'design' as ProjectCategory, label: { vi: 'Thiết kế', en: 'Design' } },
      { key: 'research' as ProjectCategory, label: { vi: 'Nghiên cứu', en: 'Research' } },
    ],
    inspectButton: { vi: 'Xem chi tiết', en: 'Inspect Case Study' },
    modal: {
      context: { vi: 'Bối cảnh bài toán', en: 'Problem Context' },
      role: { vi: 'Vai trò của tôi', en: 'My Role' },
      solution: { vi: 'Giải pháp triển khai', en: 'Solution & Craft' },
      results: { vi: 'Kết quả đạt được', en: 'Measurable Outcomes' },
      highlights: { vi: 'Điểm nhấn kỹ thuật & thiết kế', en: 'Key Execution Highlights' },
      demo: { vi: 'Mở Live Demo', en: 'Launch Live Demo' },
      github: { vi: 'Xem mã nguồn GitHub', en: 'View GitHub Repo' },
      close: { vi: 'Đóng', en: 'Close' },
    },
  },
  skillsSection: {
    index: '02.',
    title: { vi: 'Kỹ năng & Công cụ', en: 'Skills & Toolkit' },
    subtitle: {
      vi: 'Thay vì các thanh phần trăm mơ hồ, năng lực của tôi được tổ chức thành ba trụ cột thực chiến: Chuyên môn, Công cụ và Kỹ năng mềm.',
      en: 'Structured around real delivery pillars—Core Craft, Engineering & Design Tools, and Cross-Functional Soft Skills—instead of arbitrary percentage bars.',
    },
  },
  timelineSection: {
    index: '03.',
    title: { vi: 'Kinh nghiệm, Học vấn & Thành tích', en: 'Experience, Education & Milestones' },
    subtitle: {
      vi: 'Hành trình kết hợp giảng đường Kinh tế đối ngoại FTU với việc trực tiếp xây dựng sản phẩm số.',
      en: 'A timeline bridging Foreign Trade University economics coursework with hands-on digital product execution.',
    },
  },
  contactSection: {
    index: '04.',
    title: { vi: 'Liên hệ hợp tác', en: 'Let’s Build Together' },
    subtitle: {
      vi: 'Đang tìm kiếm cơ hội thực tập Product Designer / Frontend Developer, dự án freelance MVP hoặc hợp tác hackathon.',
      en: 'Open to Product Designer / Frontend Developer internships, freelance MVP builds, and interdisciplinary product collaborations.',
    },
    form: {
      nameLabel: { vi: 'Họ và tên', en: 'Your Name' },
      namePlaceholder: { vi: 'Nguyễn Minh Anh', en: 'Alex Nguyen' },
      emailLabel: { vi: 'Email liên hệ', en: 'Email Address' },
      emailPlaceholder: { vi: 'minhanh@company.vn', en: 'alex@company.com' },
      topicLabel: { vi: 'Nhu cầu hợp tác', en: 'Collaboration Topic' },
      topics: {
        vi: [
          'Thiết kế UX/UI & Prototype',
          'Phát triển Web App / Landing Page',
          'Cơ hội Thực tập / Full-time',
          'Trao đổi chuyên môn / Hackathon',
        ],
        en: [
          'UX/UI Design & Prototyping',
          'Web App / Frontend Development',
          'Internship / Product Role',
          'Hackathon / Research Collaboration',
        ],
      },
      messageLabel: { vi: 'Nội dung tin nhắn', en: 'Project Brief or Message' },
      messagePlaceholder: {
        vi: 'Chia sẻ ngắn gọn về sản phẩm, thời gian dự kiến hoặc vấn đề bạn muốn giải quyết...',
        en: 'Briefly describe your product idea, timeline, or problem you want to solve...',
      },
      submit: { vi: 'Gửi lời nhắn', en: 'Send Message' },
      successTitle: { vi: 'Đã ghi nhận lời nhắn của bạn!', en: 'Message received!' },
      successBody: {
        vi: 'Cảm ơn bạn đã kết nối. Lưu Phú An sẽ phản hồi qua email trong vòng 24 giờ.',
        en: 'Thanks for reaching out. Lưu Phú An will reply via email within 24 hours.',
      },
      sendAnother: { vi: 'Gửi tin nhắn khác', en: 'Send another message' },
    },
    directInfo: {
      copyEmail: { vi: 'Sao chép Email', en: 'Copy Email' },
      copied: { vi: 'Đã sao chép', en: 'Copied' },
      availability: {
        vi: 'Sẵn sàng cho dự án mới & kỳ thực tập 2026–2027',
        en: 'Available for freelance builds & 2026–2027 internships',
      },
    },
  },
  cvModal: {
    title: { vi: 'Hồ sơ năng lực (CV) — Lưu Phú An', en: 'Curriculum Vitae — Lưu Phú An' },
    printBtn: { vi: 'In / Lưu PDF', en: 'Print / Save PDF' },
    downloadHtmlBtn: { vi: 'Tải file CV (.html)', en: 'Download CV (.html)' },
  },
  footer: {
    copyright: {
      vi: '© 2026 Lưu Phú An. Thiết kế & lập trình tại Việt Nam.',
      en: '© 2026 Lưu Phú An. Designed & engineered in Vietnam.',
    },
    backToTop: { vi: 'Lên đầu trang', en: 'Back to top' },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tradeflow-ftu',
    index: '01',
    category: 'webapp',
    categoryLabel: { vi: 'Web App', en: 'Web App' },
    year: '2026',
    title: {
      vi: 'TradeFlow FTU — Tra cứu HS Code & Dự toán Thuế XNK',
      en: 'TradeFlow FTU — HS Code & Cross-Border Tariff Calculator',
    },
    subtitle: {
      vi: 'Ứng dụng web giúp doanh nghiệp SME và sinh viên Ngoại thương tính nhanh biểu thuế EVFTA, CPTPP và chi phí Incoterms 2020.',
      en: 'A web platform helping Vietnamese SME exporters and FTU students calculate EVFTA/CPTPP preferential tariffs and Incoterms 2020 landed costs.',
    },
    image: '/src/assets/images/project_tradeflow_ftu_1795769195153.jpg',
    imageAlt: {
      vi: 'Giao diện bảng điều khiển TradeFlow FTU hiển thị tuyến vận chuyển và bảng biểu thuế xuất nhập khẩu',
      en: 'TradeFlow FTU web dashboard interface showing global shipping routes and import-export tariff tables',
    },
    accentColor: 'cobalt',
    featuredSpan: true,
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Figma'],
    context: {
      vi: 'Các doanh nghiệp xuất khẩu nhỏ tại Việt Nam và sinh viên ngành Kinh tế đối ngoại thường mất 20–35 phút đối chiếu thủ công giữa biểu thuế ưu đãi MFN, EVFTA, CPTPP và các điều kiện FOB/CIF trên nhiều file Excel rời rạc.',
      en: 'Vietnamese SME exporters and International Economics students typically spend 20–35 minutes cross-checking MFN, EVFTA, and CPTPP tariff schedules alongside FOB/CIF cost sheets across fragmented spreadsheets.',
    },
    role: {
      vi: 'Product Designer & Solo Frontend Engineer — Khảo sát 18 sinh viên/chuyên viên chứng từ, thiết kế kiến trúc thông tin trên Figma và tự tay lập trình toàn bộ giao diện React + bộ máy tính thuế.',
      en: 'Product Designer & Solo Frontend Engineer — Interviewed 18 trade coordinators and students, architected the Figma design system, and engineered the React + TypeScript calculation engine.',
    },
    solution: {
      vi: 'Xây dựng bộ tìm kiếm HS Code tức thời có gợi ý thông minh, bảng so sánh song song thuế suất theo từng hiệp định FTA và máy tính chi phí hạ cánh (Landed Cost) theo chuẩn Incoterms 2020 với khả năng xuất báo cáo 1 chạm.',
      en: 'Built an instant fuzzy HS Code lookup, side-by-side FTA preferential rate comparison matrix, and interactive Incoterms 2020 landed-cost simulator with one-click printable quote export.',
    },
    results: [
      {
        metric: '-62%',
        label: { vi: 'Thời gian tra cứu & lập bảng dự toán', en: 'Reduction in tariff estimation time' },
      },
      {
        metric: '340+',
        label: { vi: 'Người dùng thử nghiệm tại FTU & SME', en: 'Active beta testers at FTU & SMEs' },
      },
      {
        metric: '98/100',
        label: { vi: 'Điểm Lighthouse Performance', en: 'Lighthouse Performance score' },
      },
    ],
    highlights: {
      vi: [
        'Tối ưu bảng dữ liệu số với font monospace tabular-nums giúp đối chiếu mã HS 8 chữ số không bị lệch dòng.',
        'Hỗ trợ chế độ song ngữ Việt - Anh cho thuật ngữ hải quan và chứng từ C/O.',
        'Kiến trúc state cục bộ giúp tính toán tức thì dưới 16ms ngay trên trình duyệt.',
      ],
      en: [
        'Precision tabular-numeral data tables engineered for scanning 8-digit HS codes cleanly.',
        'Built-in Vietnamese–English customs terminology glossary and C/O form guidance.',
        'Zero-latency client-side calculation engine responding under 16ms per input.',
      ],
    },
    demoUrl: 'https://tradeflow-ftu.vercel.app',
    githubUrl: 'https://github.com/luuphuan-dev/tradeflow-ftu',
  },
  {
    id: 'saigon-metro-go',
    index: '02',
    category: 'design',
    categoryLabel: { vi: 'Thiết kế', en: 'Design' },
    year: '2025',
    title: {
      vi: 'Urban Flow Metro — Thiết kế trải nghiệm đa phương tiện TP.HCM',
      en: 'Urban Flow Metro — Multimodal Transit Experience Design',
    },
    subtitle: {
      vi: 'Hệ thống giao diện ứng dụng kết nối tuyến Metro số 1 Bến Thành – Suối Tiên với xe buýt điện và xe đạp công cộng.',
      en: 'Mobile UI/UX architecture connecting HCMC Metro Line 1 with feeder electric buses and public bike-sharing.',
    },
    image: '/src/assets/images/project_saigon_transit_1795769196008.jpg',
    imageAlt: {
      vi: 'Thiết kế giao diện di động Urban Flow Metro với bản đồ tuyến đường hình học màu đỏ, xanh dương và vàng',
      en: 'Urban Flow Metro mobile app screens featuring geometric transit routes in red, cobalt blue, and yellow',
    },
    accentColor: 'crimson',
    stack: ['Figma', 'Interactive Prototyping', 'Design System', 'Usability Testing'],
    context: {
      vi: 'Khi tuyến Metro số 1 đi vào vận hành, người đi làm và sinh viên gặp khó khăn ở chặng đầu – chặng cuối (first/last-mile) vì thông tin giờ xe buýt kết nối, giá vé tích hợp và lối ra nhà ga nằm ở các ứng dụng tách biệt.',
      en: 'With Metro Line 1 launching, daily commuters struggled with first- and last-mile connections because feeder bus schedules, unified fare passes, and station exit maps lived in disconnected apps.',
    },
    role: {
      vi: 'Lead UX/UI Designer — Thực hiện field study tại 4 nhà ga, thiết kế luồng điều hướng 1 chạm (thumb-zone friendly) và hệ thống bản đồ tuyến mang cảm hứng Pop Art tối giản.',
      en: 'Lead UX/UI Designer — Conducted field shadowing across 4 stations, designed thumb-zone navigation flows, and crafted a high-contrast geometric transit map language.',
    },
    solution: {
      vi: 'Thiết kế bản đồ sơ đồ hóa màu sắc tương phản cao (đỏ – xanh dương – vàng) dễ đọc dưới ánh nắng ngoài trời, kết hợp thẻ đếm ngược giờ tàu theo thời gian thực và vé QR liên thông.',
      en: 'Created an outdoor-legible, high-contrast color-coded route diagram paired with live countdown departure cards and a unified tap-to-board QR pass.',
    },
    results: [
      {
        metric: '86/100',
        label: { vi: 'Điểm SUS Usability Test (28 người dùng)', en: 'SUS Usability Score (28 commuters)' },
      },
      {
        metric: '1.8s',
        label: { vi: 'Thời gian tìm tuyến kết nối trung bình', en: 'Avg. time to locate transfer route' },
      },
      {
        metric: '42',
        label: { vi: 'Màn hình & trạng thái tương tác hoàn chỉnh', en: 'Interactive screens & edge states' },
      },
    ],
    highlights: {
      vi: [
        'Tuân thủ chuẩn tương phản WCAG AA trên mọi trạng thái tuyến tàu để hỗ trợ người mù màu.',
        'Thiết kế micro-animation chuyển tuyến mượt mà trong Figma Smart Animate.',
      ],
      en: [
        'WCAG AA contrast compliance across all line colors with distinct iconography for color-blind accessibility.',
        'Seamless transfer-card transitions prototyped with Figma Smart Animate.',
      ],
    },
    demoUrl: 'https://www.figma.com/community',
    githubUrl: 'https://github.com/luuphuan-dev/urban-flow-tokens',
  },
  {
    id: 'saigon-zine-press',
    index: '03',
    category: 'webapp',
    categoryLabel: { vi: 'Web App', en: 'Web App' },
    year: '2026',
    title: {
      vi: 'Zine Studio — Trình dàn trang Tạp chí Pop Art trên Web',
      en: 'Zine Studio — Interactive Pop Art Editorial Builder',
    },
    subtitle: {
      vi: 'Công cụ web cho phép nghệ sĩ trẻ tự dàn trang ấn phẩm zine, thêm lưới halftone Ben-Day và xuất bản trực tuyến.',
      en: 'Browser-based editorial layout tool empowering indie creators to compose Pop Art spreads with halftone textures and export print-ready sheets.',
    },
    image: '/src/assets/images/project_zine_studio_1795769196773.jpg',
    imageAlt: {
      vi: 'Không gian thiết kế Zine Studio với các áp phích Pop Art rực rỡ màu vàng, hồng và xanh cobalt',
      en: 'Zine Studio Pop Art editorial layout workspace with vivid yellow, magenta, and cobalt typography posters',
    },
    accentColor: 'yellow',
    stack: ['React', 'TypeScript', 'CSS Grid', 'SVG Filters', 'Motion'],
    context: {
      vi: 'Các nhà sáng tạo độc lập và CLB sinh viên muốn tạo ấn phẩm poster/zine phong cách Pop Art & Chủ nghĩa tối đa nhưng thường bị giới hạn bởi các mẫu Canva lặp lại hoặc phần mềm InDesign phức tạp.',
      en: 'Indie creators and student art collectives wanted bold Maximalist and Pop Art zines without struggling through heavy desktop DTP tools or generic templates.',
    },
    role: {
      vi: 'Creator & Full-stack Frontend Developer — Lên ý tưởng thị giác, xây dựng hệ thống lưới động 12 cột và bộ tạo lớp phủ halftone SVG thời gian thực.',
      en: 'Creator & Frontend Engineer — Directed the visual language, engineered the 12-column dynamic grid composer, and built live SVG Ben-Day halftone overlays.',
    },
    solution: {
      vi: 'Phát triển canvas kéo-thả trực quan trên trình duyệt với 14 bộ phối màu Pop Art chuẩn in ấn, kho khung chữ display tiếng Việt có dấu sắc nét và xuất file PNG/PDF độ phân giải cao.',
      en: 'Shipped an intuitive browser composer featuring 14 curated Pop Art ink palettes, Vietnamese-diacritic display typography presets, and high-DPI PDF/PNG print export.',
    },
    results: [
      {
        metric: '1.2K+',
        label: { vi: 'Trang zine được tạo trong tháng đầu', en: 'Zine spreads exported in month 1' },
      },
      {
        metric: '60fps',
        label: { vi: 'Tốc độ thao tác canvas với GPU transform', en: 'Smooth canvas pan/zoom framerate' },
      },
      {
        metric: '14',
        label: { vi: 'Bộ phối màu in lụa (Screenprint Palettes)', en: 'Curated screenprint ink palettes' },
      },
    ],
    highlights: {
      vi: [
        'Tự động kiểm tra tỷ lệ tương phản chữ trên nền màu rực rỡ theo thời gian thực.',
        'Hỗ trợ phím tắt chuyên nghiệp (Undo/Redo, Grid Snap, Duplicate Layer).',
      ],
      en: [
        'Real-time contrast guardrails ensuring typography stays legible over vivid Pop Art blocks.',
        'Keyboard-first workflow with Undo/Redo history, grid snapping, and layer duplication.',
      ],
    },
    demoUrl: 'https://zine-studio-pop.vercel.app',
    githubUrl: 'https://github.com/luuphuan-dev/zine-studio',
  },
  {
    id: 'chiadeu-fintech',
    index: '04',
    category: 'webapp',
    categoryLabel: { vi: 'Web App', en: 'Web App' },
    year: '2025',
    title: {
      vi: 'ChiaĐều — Quản lý Quỹ Nhóm & Tối ưu Công nợ Sinh viên',
      en: 'ChiaĐều — Smart Group Expense & VietQR Settlement App',
    },
    subtitle: {
      vi: 'Web app chia tiền đi chơi, quản lý quỹ CLB Ngoại thương với thuật toán tối giản số lần chuyển khoản và tạo mã VietQR tự động.',
      en: 'Student club treasury & trip expense splitter using minimum-transaction graph simplification and instant VietQR payment codes.',
    },
    image: '/src/assets/images/project_chiadeu_fintech_1795769197205.jpg',
    imageAlt: {
      vi: 'Màn hình ứng dụng tài chính ChiaĐều hiển thị biểu đồ chi tiêu nhóm và thống kê dòng tiền',
      en: 'ChiaĐều group finance web application showing clean monthly spending charts and split balances',
    },
    accentColor: 'cobalt',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'VietQR API', 'LocalStorage'],
    context: {
      vi: 'Sau mỗi chuyến đi hoặc sự kiện CLB tại đại học, việc tổng hợp hóa đơn ăn uống, chia tỷ lệ khác nhau cho từng thành viên và nhắc nợ thủ công thường gây nhầm lẫn và tốn hàng chục giao dịch nhỏ lẻ.',
      en: 'After university trips or club events, reconciling mixed receipts and collecting dozens of tiny transfers creates friction and calculation errors.',
    },
    role: {
      vi: 'Product Designer & Frontend Developer — Thiết kế luồng nhập hóa đơn trong 10 giây và lập trình thuật toán rút gọn đồ thị nợ (Min-Cash-Flow).',
      en: 'Product Designer & Frontend Developer — Designed the 10-second receipt entry flow and implemented the Min-Cash-Flow debt simplification algorithm.',
    },
    solution: {
      vi: 'Áp dụng thuật toán đồ thị để giảm tới 70% số giao dịch phải chuyển, đồng thời sinh mã VietQR kèm nội dung chuyển khoản chuẩn xác cho từng cặp người trả – người nhận.',
      en: 'Applied a graph settlement algorithm cutting total transfers by up to 70%, paired with auto-generated VietQR codes containing exact amounts and reference notes.',
    },
    results: [
      {
        metric: '-68%',
        label: { vi: 'Số lượt chuyển khoản trong nhóm 10 người', en: 'Fewer transfers in 10-person groups' },
      },
      {
        metric: '12s',
        label: { vi: 'Thời gian hoàn tất một phiên chia hóa đơn', en: 'Average bill-split completion time' },
      },
      {
        metric: '15+',
        label: { vi: 'CLB & nhóm sinh viên FTU đang sử dụng', en: 'FTU student teams using actively' },
      },
    ],
    highlights: {
      vi: [
        'Không cần đăng nhập rườm rà: chia sẻ đường dẫn phiên nhóm là bạn bè có thể xem và quét QR ngay.',
        'Biểu đồ tròn & cột minh bạch chi tiêu theo danh mục bằng số liệu tabular-nums.',
      ],
      en: [
        'Zero-friction link sharing so teammates can inspect balances and scan VietQR immediately.',
        'Transparent category breakdown charts with crisp tabular numeric alignment.',
      ],
    },
    demoUrl: 'https://chiadeu-app.vercel.app',
    githubUrl: 'https://github.com/luuphuan-dev/chiadeu',
  },
  {
    id: 'social-commerce-ux',
    index: '05',
    category: 'research',
    categoryLabel: { vi: 'Nghiên cứu', en: 'Research' },
    year: '2025',
    title: {
      vi: 'Social Commerce Gen Z — Hành vi mua sắm qua Livestream tại Việt Nam',
      en: 'Gen Z Social Commerce — Livestream Checkout UX & Economic Study',
    },
    subtitle: {
      vi: 'Nghiên cứu liên ngành Kinh tế học hành vi & UX về các điểm nghẽn niềm tin khi chốt đơn trên nền tảng livestream.',
      en: 'Mixed-method Behavioral Economics & UX study uncovering trust and checkout friction in Vietnamese livestream shopping.',
    },
    image: '/src/assets/images/project_social_commerce_ux_1795769197918.jpg',
    imageAlt: {
      vi: 'Bàn nghiên cứu UX với sơ đồ hành trình khách hàng, ghi chú phân tích dữ liệu và bản phác thảo nguyên mẫu',
      en: 'UX research flat-lay with affinity mapping cards, customer journey blueprint, and prototype sketches',
    },
    accentColor: 'crimson',
    stack: ['UX Research', 'Behavioral Economics', 'Affinity Mapping', 'SPSS / R', 'Figma'],
    context: {
      vi: 'Tỷ lệ bỏ giỏ hàng sau khi bấm "Chốt đơn" trên livestream thương mại điện tử của người dùng trẻ khá cao do thiếu minh bạch về phí vận chuyển, thời gian giao và đánh giá thực tế của sản phẩm.',
      en: 'High post-click cart abandonment during livestream flash sales stems from hidden shipping fees, unclear delivery SLAs, and fragmented product reviews.',
    },
    role: {
      vi: 'Lead Researcher & UX Strategist — Chủ trì thiết kế bảng hỏi định lượng (420 mẫu), phỏng vấn sâu 24 người dùng tại Hà Nội & TP.HCM và đề xuất wireframe cải tiến.',
      en: 'Lead Researcher & UX Strategist — Led quantitative survey design (n=420), conducted 24 contextual interviews across Hanoi & HCMC, and prototyped checkout interventions.',
    },
    solution: {
      vi: 'Đề xuất mô hình "Transparent Mini-Checkout Drawer" hiển thị ngay phí ship ước tính, mã giảm giá tự áp dụng và video review 5 giây không che khuất khung phát livestream.',
      en: 'Proposed a non-intrusive "Transparent Mini-Checkout Drawer" surfacing real-time shipping estimates, auto-applied vouchers, and 5-second peer review clips without blocking the stream.',
    },
    results: [
      {
        metric: '420',
        label: { vi: 'Mẫu khảo sát hợp lệ tại Hà Nội & TP.HCM', en: 'Validated survey respondents' },
      },
      {
        metric: '+31%',
        label: { vi: 'Tăng tỷ lệ hoàn tất checkout trên bản thử nghiệm', en: 'Higher checkout completion in A/B test' },
      },
      {
        metric: 'Top 5',
        label: { vi: 'Đề tài Nghiên cứu khoa học sinh viên FTU', en: 'FTU Student Research Finalist' },
      },
    ],
    highlights: {
      vi: [
        'Kết hợp khung phân tích Kinh tế học hành vi (Loss Aversion, Anchoring) với Usability Testing.',
        'Xuất bản bộ hướng dẫn thiết kế Micro-copy giảm lo âu cho người mua hàng lần đầu.',
      ],
      en: [
        'Synthesized Behavioral Economics principles (Loss Aversion, Anchoring) with task-based usability testing.',
        'Published an actionable micro-copy playbook reducing first-time buyer hesitation.',
      ],
    },
    demoUrl: 'https://www.behance.net',
    githubUrl: 'https://github.com/luuphuan-dev/social-commerce-ux-study',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'core',
    index: '01',
    title: { vi: 'Chuyên môn cốt lõi', en: 'Core Expertise' },
    subtitle: {
      vi: 'Nền tảng kết hợp giữa Thiết kế, Kỹ thuật và Kinh tế',
      en: 'Bridging Design Craft, Engineering & Trade Economics',
    },
    accent: 'cobalt',
    items: [
      {
        name: { vi: 'UX Research & Kiến trúc thông tin', en: 'UX Research & Information Architecture' },
        detail: {
          vi: 'Phỏng vấn sâu, User Journey Mapping, Wireframing và kiểm thử khả năng sử dụng (SUS).',
          en: 'Contextual interviews, User Journey Mapping, Wireframing, and SUS usability testing.',
        },
      },
      {
        name: { vi: 'UI Design & Design Systems', en: 'UI Design & Design Systems' },
        detail: {
          vi: 'Hệ thống lưới, Typography song ngữ, Token hóa màu sắc và chuẩn tiếp cận WCAG AA.',
          en: 'Grid systems, bilingual typography, design tokens, and WCAG AA accessibility.',
        },
      },
      {
        name: { vi: 'Frontend Web Engineering', en: 'Frontend Web Engineering' },
        detail: {
          vi: 'Xây dựng ứng dụng SPA chuẩn responsive, tối ưu hiệu năng render và animation 60fps.',
          en: 'Building responsive SPAs with clean state architecture, fast load times, and 60fps motion.',
        },
      },
      {
        name: { vi: 'Phân tích Kinh tế & Thương mại số', en: 'International Trade & Product Analytics' },
        detail: {
          vi: 'Tư duy mô hình kinh doanh, xuất nhập khẩu, định giá và hành vi người tiêu dùng.',
          en: 'Unit economics, cross-border trade workflows, pricing logic, and behavioral analysis.',
        },
      },
    ],
  },
  {
    id: 'tools',
    index: '02',
    title: { vi: 'Công cụ & Công nghệ', en: 'Tools & Tech Stack' },
    subtitle: {
      vi: 'Bộ công cụ thực chiến từ phác thảo đến triển khai',
      en: 'Production workflow from sketch to deployment',
    },
    accent: 'yellow',
    items: [
      {
        name: { vi: 'Thiết kế & Nguyên mẫu', en: 'Design & Prototyping' },
        detail: {
          vi: 'Figma (Auto Layout, Variables, Smart Animate), FigJam, Adobe Illustrator, Framer.',
          en: 'Figma (Auto Layout, Variables, Smart Animate), FigJam, Adobe Illustrator, Framer.',
        },
      },
      {
        name: { vi: 'Ngôn ngữ & Framework', en: 'Languages & Frameworks' },
        detail: {
          vi: 'TypeScript, JavaScript (ES2024), React 19, Next.js, Vite, HTML5, CSS3.',
          en: 'TypeScript, JavaScript (ES2024), React 19, Next.js, Vite, HTML5, CSS3.',
        },
      },
      {
        name: { vi: 'Styling & Chuyển động', en: 'Styling & Motion' },
        detail: {
          vi: 'Tailwind CSS v4, Motion (Framer Motion), CSS Grid/Subgrid, SVG Graphics.',
          en: 'Tailwind CSS v4, Motion (Framer Motion), CSS Grid/Subgrid, SVG Graphics.',
        },
      },
      {
        name: { vi: 'Quản lý & Dữ liệu', en: 'Workflow & Data' },
        detail: {
          vi: 'Git / GitHub, Vercel, REST API, Google Analytics 4, SPSS / Excel nâng cao.',
          en: 'Git / GitHub, Vercel, REST APIs, Google Analytics 4, SPSS & financial modeling.',
        },
      },
    ],
  },
  {
    id: 'soft',
    index: '03',
    title: { vi: 'Kỹ năng mềm & Tư duy', en: 'Soft Skills & Mindset' },
    subtitle: {
      vi: 'Cách tôi làm việc cùng đội ngũ và khách hàng',
      en: 'How I collaborate across teams and stakeholders',
    },
    accent: 'crimson',
    items: [
      {
        name: { vi: 'Giao tiếp liên ngành (Design × Dev × Biz)', en: 'Cross-Functional Translation' },
        detail: {
          vi: 'Nói cùng ngôn ngữ với cả lập trình viên, nhà thiết kế và bộ phận kinh doanh.',
          en: 'Translating seamlessly between engineering constraints, UX craft, and business KPIs.',
        },
      },
      {
        name: { vi: 'Tự chủ & Ship sản phẩm nhanh', en: 'High Ownership & Rapid Shipping' },
        detail: {
          vi: 'Khả năng tự xoay sở trọn vẹn một MVP từ nghiên cứu đến code hoàn chỉnh.',
          en: 'End-to-end ownership taking ambiguous ideas from research to live web apps solo.',
        },
      },
      {
        name: { vi: 'Thuyết trình song ngữ Việt - Anh', en: 'Bilingual Storytelling (VI / EN)' },
        detail: {
          vi: 'Trình bày case study, bảo vệ giải pháp thiết kế và viết tài liệu sản phẩm rõ ràng.',
          en: 'Pitching case studies, defending design decisions, and writing concise specs in VI & EN.',
        },
      },
      {
        name: { vi: 'Tư duy phản biện & Giải quyết vấn đề', en: 'Structured Problem Solving' },
        detail: {
          vi: 'Phân tách bài toán lớn thành các giả thuyết có thể đo lường và kiểm chứng nhanh.',
          en: 'Decomposing complex workflows into testable hypotheses with measurable user outcomes.',
        },
      },
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'ftu-degree',
    period: { vi: '2024 — 2028', en: '2024 — 2028' },
    type: { vi: 'Học vấn', en: 'Education' },
    title: {
      vi: 'Sinh viên năm 3 — Ngành Kinh tế đối ngoại (K65)',
      en: 'Year 3 Undergraduate — International Economics (K65)',
    },
    organization: {
      vi: 'Trường Đại học Ngoại thương (FTU)',
      en: 'Foreign Trade University (FTU)',
    },
    description: {
      vi: 'Đào tạo chuyên sâu về Thương mại quốc tế, Thanh toán quốc tế, Logistics và Kinh tế lượng. Áp dụng trực tiếp kiến thức ngoại thương vào việc thiết kế các sản phẩm số B2B và thương mại điện tử.',
      en: 'Specializing in International Trade, Global Payments, Logistics, and Econometrics—applying real domain expertise to B2B SaaS and e-commerce product design.',
    },
    outcome: {
      vi: 'GPA hiện tại: 3.72 / 4.0 · Học bổng Khuyến khích học tập',
      en: 'Current GPA: 3.72 / 4.0 · Academic Merit Scholarship',
    },
  },
  {
    id: 'freelance-builder',
    period: { vi: '06/2025 — Hiện tại', en: '06/2025 — Present' },
    type: { vi: 'Kinh nghiệm', en: 'Experience' },
    title: {
      vi: 'Product Designer & Frontend Developer (Freelance / Indie)',
      en: 'Product Designer & Frontend Developer (Freelance / Indie)',
    },
    organization: {
      vi: 'Dự án độc lập & Khách hàng Startup',
      en: 'Independent Studio & Early-Stage Startups',
    },
    description: {
      vi: 'Trực tiếp tư vấn UX/UI, thiết kế giao diện và lập trình hoàn chỉnh hơn 10 ứng dụng web, dashboard nội bộ và trang đích chuyển đổi cao cho các đội ngũ EdTech, Logistics và F&B.',
      en: 'Consulted, designed, and coded 10+ web applications, internal dashboards, and high-converting landing pages for EdTech, Logistics, and F&B teams.',
    },
    outcome: {
      vi: '10+ sản phẩm đã triển khai thực tế · Tỷ lệ hài lòng khách hàng 100%',
      en: '10+ live shipped web apps · 100% repeat client collaboration',
    },
  },
  {
    id: 'vnpaytech-intern',
    period: { vi: '03/2025 — 09/2025', en: '03/2025 — 09/2025' },
    type: { vi: 'Kinh nghiệm', en: 'Experience' },
    title: {
      vi: 'Thực tập sinh UX/UI Design (Product Team)',
      en: 'UX/UI Design Intern (Product Team)',
    },
    organization: {
      vi: 'VnPayTech Studio',
      en: 'VnPayTech Studio',
    },
    description: {
      vi: 'Tham gia chuẩn hóa thư viện UI Component trên Figma, phối hợp trực tiếp với team Frontend React để đảm bảo tính đồng nhất pixel và tối ưu trải nghiệm thanh toán trên di động.',
      en: 'Standardized Figma component libraries and partnered directly with React engineers to tighten design-to-code parity and streamline mobile checkout flows.',
    },
    outcome: {
      vi: 'Đóng góp 48 components · Giảm 22% tỷ lệ rời bỏ ở bước xác nhận QR',
      en: 'Shipped 48 system components · Reduced QR checkout drop-off by 22%',
    },
  },
  {
    id: 'ftu-hackathon',
    period: { vi: '11/2024', en: '11/2024' },
    type: { vi: 'Thành tích', en: 'Achievement' },
    title: {
      vi: 'Giải Nhì — FTU Digital Innovation & E-Commerce Challenge',
      en: '2nd Runner-Up — FTU Digital Innovation & E-Commerce Challenge',
    },
    organization: {
      vi: 'Đại học Ngoại thương & Đối tác Doanh nghiệp',
      en: 'Foreign Trade University & Industry Partners',
    },
    description: {
      vi: 'Đảm nhiệm vai trò Product Lead & Frontend Dev trong đội 4 người, phát triển bản demo hệ thống gợi ý mã HS và kiểm tra chứng từ C/O điện tử trong 48 giờ.',
      en: 'Served as Product Lead & Frontend Developer in a 4-person squad, building an interactive HS Code & electronic C/O verification prototype in 48 hours.',
    },
    outcome: {
      vi: 'Vượt qua 60+ đội thi toàn trường · Nhận đề nghị ươm tạo sản phẩm',
      en: 'Placed top among 60+ university teams · Selected for product incubation',
    },
  },
  {
    id: 'ftu-club-lead',
    period: { vi: '09/2023 — 12/2024', en: '09/2023 — 12/2024' },
    type: { vi: 'Hoạt động', en: 'Leadership' },
    title: {
      vi: 'Trưởng ban Thiết kế & Công nghệ',
      en: 'Head of Design & Technology',
    },
    organization: {
      vi: 'CLB Kinh doanh & Sáng tạo FTU',
      en: 'FTU Business & Innovation Club',
    },
    description: {
      vi: 'Điều phối đội ngũ 12 thành viên thiết kế nhận diện sự kiện, xây dựng microsite đăng ký cuộc thi và hệ thống check-in QR tự động.',
      en: 'Led a 12-member creative tech team crafting event visual identities, competition registration microsites, and automated QR check-in portals.',
    },
    outcome: {
      vi: 'Phục vụ hơn 2.500 lượt sinh viên tham gia các hội thảo & cuộc thi',
      en: 'Supported 2,500+ student attendees across flagship workshops & contests',
    },
  },
];
