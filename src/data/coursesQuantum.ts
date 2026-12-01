import type { Course } from "./courses";
import lab from "@/assets/courses/quantum-security-lab.jpg";
import migration from "@/assets/courses/quantum-security-migration.jpg";
import workshop from "@/assets/courses/quantum-resilience-workshop.jpg";

export const quantumImages = [lab, migration, workshop];
export const quantumTrack = { id: "quantum-security", titleKey: "quantum.title", descriptionKey: "quantum.description" };

export const quantumCourse: Course = {
  slug: "post-quantum-security-resilience",
  title: "Post-Quantum Security & Quantum Resilience",
  category: "Quantum Security & Resilience",
  categoryAnchor: quantumTrack.id,
  tagline: "Prepare your infrastructure, cryptography and organisation for the quantum era.",
  heroImage: lab,
  heroAlt: "Illustrative cybersecurity engineers reviewing cryptographic infrastructure",
  generatedHero: true,
  duration: "2-day technical core · Optional bespoke extension",
  partnershipWith: "Dr Tan Teik Guan, PQCee Pte Ltd",
  nextRunDate: "",
  whyAttend: "Singapore’s Cyber Security Agency (CSA) advisory of 14 October 2026 makes the case for acting now. With encrypted data potentially being harvested today for decryption later, waiting for a cryptographically relevant quantum computer could leave too little time for a multi-year transition.\n\nFor Critical Information Infrastructure (CII) owners, the first milestone is 31 March 2027: submit a quantum-safe migration plan to CSA via Sector Leads, with a responsible board member or senior leader accountable for migration. From 1 January 2028, applicable contracts to procure and implement new CII computer and computer systems with a digital component must support quantum-safe algorithms/technologies and/or be quantum-safe-ready—capable of supporting them by 31 December 2031, when CII migration must be completed. Other organisations exposed to quantum risks should aim to have a migration plan by end-2027 and are encouraged to complete migration by 2035.\n\nThis programme helps you turn that national direction into practical action. Understand where to start—long-lived sensitive data, internet-facing systems and long-lifespan equipment—and how to build the ownership, leadership awareness and cryptographic agility needed for a phased migration. Learn to frame the conversation around regulatory obligations, customer trust, data breaches and business resilience, not just technical cryptography.\n\nThe two-day technical core equips IT professionals to understand quantum threats, discuss risks with management and guide teams towards a post-quantum migration. Organisations can extend the same learning journey into a bespoke financial-sector capability programme, with scope and delivery agreed by enquiry.",
  whyAttendReference: {
    label: "Source: CSA — Advisory on Quantum-Safe Migration for Organisations",
    href: "https://www.csa.gov.sg/alerts-and-advisories/advisories/advisory-on-quantum-safe-migration-for-organisations/",
  },
  objectives: [
    "Understand quantum computing, quantum gates and the security implications of quantum algorithms.",
    "Identify vulnerabilities in encryption, digital signing and public-key cryptography, including near-term and longer-term business risks.",
    "Explore NIST post-quantum algorithms, ETSI QKD and relevant international and Singapore governance approaches.",
    "Build a post-quantum readiness framework, migration roadmap and resource plan.",
    "Practise cryptographic discovery, Cryptographic Bill of Materials (CBOM) and quantum-safe migration of SSH and file transfer.",
    "Translate technical findings into management conversations and organisational next steps.",
  ],
  whoShouldAttend: [
    "Critical Information Infrastructure (CII) owners responsible for systems delivering essential services, including teams preparing migration-plan submissions to CSA via Sector Leads",
    "Organisations holding sensitive information that must remain confidential for many years",
    "Providers of important or critical services—such as communications and digital transactions—where information integrity and confidentiality are essential",
    "IT, infrastructure, cybersecurity, risk, governance and procurement professionals leading or supporting quantum-safe migration",
    "Financial-sector teams seeking a bespoke quantum resilience learning journey",
  ],
  prerequisites: ["Basic digital literacy", "Diploma in a STEM discipline"],
  courseDesign: "One course, with a two-day technical core and an optional bespoke extension. Core lessons run from 9:00am to 5:30pm, including lunch and breaks; Day 1 registration begins at 8:45am. The extended financial-sector journey is scoped separately and is not included in the two-day core.",
  schedule: [
    { day: "Day 1 · Quantum computing and cryptography", items: ["Current quantum industry landscape, quantum gates and algorithms, including a 30-minute hands-on Shor’s algorithm exercise", "Encryption, digital signing, business applications of public-key cryptography and quantum vulnerabilities"] },
    { day: "Day 1 · Standards, compliance and governance", items: ["NIST PQC algorithms, ETSI QKD and approaches from NSA, EU, Australia, MAS and CSA", "60-minute hands-on exploration of NIST PQC algorithms and QKD protocols"] },
    { day: "Day 2 · Readiness and discovery", items: ["Post-quantum readiness framework, migration roadmaps, manpower and resource requirements", "Pilot projects: discovery, mitigation and verification; 60-minute cryptographic discovery and CBOM exercise"] },
    { day: "Day 2 · Applied migration", items: ["Planning a real-world post-quantum migration", "Three-hour hands-on quantum-safe migration project covering SSH and file transfer"] },
    { day: "Optional bespoke extension · Financial-sector quantum resilience", items: ["A customised journey of at least four weeks can be scoped for a cohort of 30–45 participants; duration, cohort size and delivery are agreed separately", "Quantum information science, algorithms, architecture, communications and sensing; cryptographic agility, PQC, quantum readiness and resilience", "Banking, financial services, digital identity and financial market infrastructure use cases, governance and risk-management workshops", "Proposed blend of in-person and live virtual learning, pre- and post-programme assessments and an applied team project", "Programme materials, participant resources and a final report documenting learning outcomes and quantum resilience recommendations", "International venues, research collaboration, laboratory access and external partners are subject to separate feasibility and confirmation—not included or guaranteed"] },
  ],
  practicalActivities: ["Quantum-gate and Shor’s algorithm exercise", "NIST PQC algorithm and QKD protocol exploration", "Cryptographic discovery and CBOM", "Quantum-safe SSH and file-transfer migration"],
  fees: { selfSponsored: "Contact us for fees", corporateSmall: "Contact us for a tailored quotation", corporateLarge: "Contact us for a tailored quotation" },
  feeNotes: ["The two-day core and optional bespoke extension are quoted according to the agreed scope."],
  certificationStatus: "Professional development course",
  seoTitle: "Post-Quantum Security & Quantum Resilience | Metaskills Institute",
  seoDescription: "Two-day post-quantum security training with practical cryptographic discovery and migration, plus an optional bespoke financial-sector quantum resilience extension.",
  whatsappMessage: "Hello Metaskills Institute, I would like to enquire about Post-Quantum Security & Quantum Resilience, including the two-day core and optional bespoke extension.",
};

const zh: Partial<Course> = {
  title: "后量子安全与量子韧性", category: "量子安全与韧性",
  tagline: "为量子时代做好基础设施、密码技术及组织准备。",
  duration: "两天技术核心课程 · 可选定制拓展",
  whyAttend: "新加坡网络安全局（CSA）于2026年10月14日发布的公告明确说明，机构现在就需要行动。加密数据可能在今天被截取并保存，待日后量子能力成熟后再解密；若等到密码学相关量子计算机出现才开始，可能已没有足够时间完成这项多年过渡。\n\n对关键信息基础设施（CII）拥有者而言，首个里程碑是2027年3月31日：通过行业主管向CSA提交量子安全迁移计划，并明确由一名负责的董事会成员或高层领导对迁移负责。自2028年1月1日起，适用于采购及实施含数字组件的新CII计算机和计算机系统的合同，必须支持量子安全算法／技术，和／或具备量子安全准备能力，即在2031年12月31日前能够支持相关算法／技术；CII迁移也须在该日期前完成。其他面临量子风险的机构应力争在2027年底前制定迁移计划，并应在2035年前完成迁移。\n\n本课程帮助您将国家层面的指导转化为实际行动。了解应从何处着手——需长期保密的敏感数据、面向互联网的系统及生命周期较长的设备——并建立分阶段迁移所需的明确责任、管理层认知及密码敏捷性。学习如何围绕监管义务、客户信任、数据泄露及业务韧性展开沟通，而不仅限于密码技术细节。\n\n两天技术核心课程帮助IT专业人士理解量子威胁、与管理层讨论风险，并引导团队开展后量子迁移。机构可通过咨询，将同一学习路径拓展为面向金融行业的定制能力发展课程，具体范围与授课安排另行商定。",
  whyAttendReference: {
    label: "来源：新加坡网络安全局——机构量子安全迁移公告",
    href: "https://www.csa.gov.sg/alerts-and-advisories/advisories/advisory-on-quantum-safe-migration-for-organisations/",
  },
  objectives: ["理解量子计算、量子门及量子算法的安全影响。", "识别加密、数字签名及公钥密码技术中的漏洞，以及近期与长期业务风险。", "探索NIST后量子算法、ETSI QKD及相关国际和新加坡治理方法。", "建立后量子准备框架、迁移路线图及资源计划。", "实践密码资产发现、密码物料清单（CBOM）以及SSH和文件传输的量子安全迁移。", "将技术发现转化为管理层沟通与组织行动。"],
  whoShouldAttend: [
    "负责提供基本服务之系统的关键信息基础设施（CII）拥有者，包括准备通过行业主管向CSA提交迁移计划的团队",
    "持有须长期保密敏感信息的机构",
    "提供通信、数字交易等重要或关键服务，且必须确保信息完整性与机密性的机构",
    "领导或支持量子安全迁移的IT、基础设施、网络安全、风险、治理及采购专业人士",
    "寻求定制量子韧性学习路径的金融行业团队",
  ],
  prerequisites: ["基本数字素养", "STEM学科文凭"],
  courseDesign: "一门课程，包含两天技术核心课程及可选定制拓展。核心课程每天上午9时至下午5时30分，含午餐及休息；第一天上午8时45分开始签到。金融行业拓展路径另行确定范围，不包含在两天核心课程内。",
  schedule: [
    { day: "第一天 · 量子计算与密码技术", items: ["量子产业现状、量子门与算法，包含30分钟Shor算法实践", "加密、数字签名、公钥密码的业务应用及量子漏洞"] },
    { day: "第一天 · 标准、合规与治理", items: ["NIST PQC算法、ETSI QKD，以及NSA、欧盟、澳大利亚、MAS及CSA的方法", "60分钟NIST PQC算法与QKD协议实践探索"] },
    { day: "第二天 · 准备与发现", items: ["后量子准备框架、迁移路线图、人力及资源需求", "发现、缓解及验证试点；60分钟密码资产发现与CBOM实践"] },
    { day: "第二天 · 应用迁移", items: ["规划实际后量子迁移", "三小时SSH及文件传输量子安全迁移项目"] },
    { day: "可选定制拓展 · 金融行业量子韧性", items: ["可为30–45名参与者规划至少四周的定制路径；时长、人数及授课安排另行商定", "量子信息科学、算法、架构、通信与传感；密码敏捷性、PQC、量子准备及韧性", "银行、金融服务、数字身份及金融市场基础设施案例，以及治理和风险管理工作坊", "拟结合面授与实时线上学习、课前课后评估及团队应用项目", "课程材料、学习资源及记录学习成果和量子韧性建议的最终报告", "国际场地、研究合作、实验室及外部伙伴需另行评估和确认，不包含或保证提供"] },
  ],
  practicalActivities: ["量子门与Shor算法实践", "NIST PQC算法与QKD协议探索", "密码资产发现及CBOM", "SSH与文件传输量子安全迁移"],
  fees: { selfSponsored: "联系我们了解费用", corporateSmall: "联系我们获取定制报价", corporateLarge: "联系我们获取定制报价" },
  feeNotes: ["两天核心课程及可选定制拓展按商定范围报价。"], certificationStatus: "专业发展课程",
};
const vi: Partial<Course> = {
  title: "An ninh Hậu lượng tử & Khả năng Chống chịu Lượng tử", category: "An ninh & Khả năng Chống chịu Lượng tử",
  tagline: "Chuẩn bị hạ tầng, mật mã và tổ chức cho kỷ nguyên lượng tử.",
  duration: "Phần kỹ thuật cốt lõi 2 ngày · Mở rộng tùy chỉnh tùy chọn",
  whyAttend: "Khuyến nghị ngày 14 tháng 10 năm 2026 của Cơ quan An ninh mạng Singapore (CSA) nêu rõ lý do các tổ chức cần hành động ngay. Dữ liệu được mã hóa có thể đang bị thu thập hôm nay để giải mã sau này; nếu chờ đến khi máy tính lượng tử có đủ năng lực phá vỡ mật mã xuất hiện, tổ chức có thể không còn đủ thời gian cho một quá trình chuyển đổi kéo dài nhiều năm.\n\nVới chủ sở hữu Hạ tầng Thông tin Quan trọng (CII), cột mốc đầu tiên là ngày 31 tháng 3 năm 2027: nộp kế hoạch chuyển đổi an toàn lượng tử cho CSA qua Sector Leads, với một thành viên hội đồng quản trị hoặc lãnh đạo cấp cao chịu trách nhiệm về việc chuyển đổi. Từ ngày 1 tháng 1 năm 2028, các hợp đồng áp dụng cho việc mua sắm và triển khai máy tính cũng như hệ thống máy tính CII mới có thành phần số phải hỗ trợ thuật toán/công nghệ an toàn lượng tử và/hoặc sẵn sàng an toàn lượng tử—tức có khả năng hỗ trợ các thuật toán/công nghệ đó trước ngày 31 tháng 12 năm 2031, khi việc chuyển đổi CII phải hoàn tất. Các tổ chức khác có rủi ro lượng tử nên đặt mục tiêu có kế hoạch chuyển đổi trước cuối năm 2027 và được khuyến khích hoàn tất chuyển đổi trước năm 2035.\n\nKhóa học giúp bạn chuyển định hướng quốc gia này thành hành động thực tiễn. Hiểu nên bắt đầu từ đâu—dữ liệu nhạy cảm cần bảo mật lâu dài, hệ thống hướng ra Internet và thiết bị có vòng đời dài—đồng thời xây dựng trách nhiệm rõ ràng, nhận thức của lãnh đạo và tính linh hoạt mật mã cho chuyển đổi theo giai đoạn. Học cách trình bày vấn đề qua nghĩa vụ tuân thủ, niềm tin khách hàng, rò rỉ dữ liệu và khả năng chống chịu kinh doanh, thay vì chỉ nói về kỹ thuật mật mã.\n\nPhần kỹ thuật cốt lõi hai ngày giúp chuyên gia CNTT hiểu các mối đe dọa lượng tử, trao đổi rủi ro với lãnh đạo và hướng dẫn đội ngũ chuyển đổi hậu lượng tử. Tổ chức có thể mở rộng cùng lộ trình thành chương trình phát triển năng lực tùy chỉnh cho ngành tài chính; phạm vi và hình thức triển khai được thỏa thuận qua tư vấn.",
  whyAttendReference: {
    label: "Nguồn: CSA — Khuyến nghị chuyển đổi an toàn lượng tử cho tổ chức",
    href: "https://www.csa.gov.sg/alerts-and-advisories/advisories/advisory-on-quantum-safe-migration-for-organisations/",
  },
  objectives: ["Hiểu điện toán lượng tử, cổng lượng tử và tác động bảo mật của thuật toán lượng tử.", "Nhận diện lỗ hổng trong mã hóa, chữ ký số và mật mã khóa công khai, gồm rủi ro kinh doanh ngắn hạn và dài hạn.", "Khám phá thuật toán hậu lượng tử NIST, ETSI QKD và các cách tiếp cận quản trị quốc tế và Singapore.", "Xây dựng khung sẵn sàng hậu lượng tử, lộ trình chuyển đổi và kế hoạch nguồn lực.", "Thực hành khám phá tài sản mật mã, danh mục thành phần mật mã (CBOM) và chuyển đổi SSH, truyền tệp an toàn lượng tử.", "Chuyển kết quả kỹ thuật thành trao đổi với lãnh đạo và các bước hành động của tổ chức."],
  whoShouldAttend: [
    "Chủ sở hữu Hạ tầng Thông tin Quan trọng (CII) chịu trách nhiệm về các hệ thống cung cấp dịch vụ thiết yếu, gồm các đội ngũ chuẩn bị nộp kế hoạch chuyển đổi cho CSA qua Sector Leads",
    "Tổ chức lưu giữ thông tin nhạy cảm cần được bảo mật trong nhiều năm",
    "Đơn vị cung cấp dịch vụ quan trọng hoặc thiết yếu—như truyền thông và giao dịch số—trong đó tính toàn vẹn và bảo mật thông tin là thiết yếu",
    "Chuyên gia CNTT, hạ tầng, an ninh mạng, rủi ro, quản trị và mua sắm dẫn dắt hoặc hỗ trợ chuyển đổi an toàn lượng tử",
    "Đội ngũ ngành tài chính cần lộ trình học tập tùy chỉnh về chống chịu lượng tử",
  ],
  prerequisites: ["Năng lực số cơ bản", "Bằng diploma thuộc lĩnh vực STEM"],
  courseDesign: "Một khóa học với phần kỹ thuật cốt lõi hai ngày và phần mở rộng tùy chỉnh tùy chọn. Giờ học cốt lõi từ 9:00 đến 17:30, gồm ăn trưa và nghỉ giải lao; đăng ký ngày đầu từ 8:45. Lộ trình mở rộng cho ngành tài chính được xác định riêng và không nằm trong phần cốt lõi hai ngày.",
  schedule: [
    { day: "Ngày 1 · Điện toán lượng tử và mật mã", items: ["Bối cảnh ngành lượng tử, cổng và thuật toán lượng tử, gồm bài thực hành thuật toán Shor 30 phút", "Mã hóa, chữ ký số, ứng dụng kinh doanh của mật mã khóa công khai và lỗ hổng lượng tử"] },
    { day: "Ngày 1 · Tiêu chuẩn, tuân thủ và quản trị", items: ["Thuật toán NIST PQC, ETSI QKD và cách tiếp cận của NSA, EU, Australia, MAS và CSA", "Khám phá thực hành thuật toán NIST PQC và giao thức QKD trong 60 phút"] },
    { day: "Ngày 2 · Sẵn sàng và khám phá", items: ["Khung sẵn sàng hậu lượng tử, lộ trình chuyển đổi và yêu cầu nhân lực, nguồn lực", "Dự án thử nghiệm khám phá, giảm thiểu và xác minh; bài tập khám phá mật mã và CBOM 60 phút"] },
    { day: "Ngày 2 · Chuyển đổi ứng dụng", items: ["Lập kế hoạch chuyển đổi hậu lượng tử thực tế", "Dự án thực hành ba giờ về chuyển đổi SSH và truyền tệp an toàn lượng tử"] },
    { day: "Mở rộng tùy chỉnh tùy chọn · Chống chịu lượng tử cho ngành tài chính", items: ["Có thể thiết kế lộ trình ít nhất bốn tuần cho 30–45 người; thời lượng, quy mô và hình thức triển khai được thỏa thuận riêng", "Khoa học thông tin, thuật toán, kiến trúc, truyền thông và cảm biến lượng tử; tính linh hoạt mật mã, PQC, sự sẵn sàng và khả năng chống chịu lượng tử", "Tình huống ngân hàng, dịch vụ tài chính, danh tính số và hạ tầng thị trường tài chính; hội thảo quản trị và quản lý rủi ro", "Đề xuất kết hợp học trực tiếp và trực tuyến thời gian thực, đánh giá trước/sau chương trình và dự án ứng dụng nhóm", "Tài liệu chương trình, nguồn học liệu và báo cáo cuối cùng về kết quả học tập, khuyến nghị chống chịu lượng tử", "Địa điểm quốc tế, hợp tác nghiên cứu, tiếp cận phòng thí nghiệm và đối tác bên ngoài cần đánh giá, xác nhận riêng; không được bao gồm hay bảo đảm"] },
  ],
  practicalActivities: ["Thực hành cổng lượng tử và thuật toán Shor", "Khám phá thuật toán NIST PQC và giao thức QKD", "Khám phá mật mã và CBOM", "Chuyển đổi SSH và truyền tệp an toàn lượng tử"],
  fees: { selfSponsored: "Liên hệ để biết học phí", corporateSmall: "Liên hệ để nhận báo giá tùy chỉnh", corporateLarge: "Liên hệ để nhận báo giá tùy chỉnh" },
  feeNotes: ["Phần cốt lõi hai ngày và phần mở rộng tùy chọn được báo giá theo phạm vi đã thỏa thuận."], certificationStatus: "Khóa phát triển chuyên môn",
};

export const localizeQuantumCourse = (course: Course, language = "en"): Course => {
  if (course.slug !== quantumCourse.slug) return course;
  const locale = language.split("-")[0];
  return { ...course, ...(locale === "zh" ? zh : locale === "vi" ? vi : {}) };
};