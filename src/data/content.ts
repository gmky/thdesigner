// Toàn bộ nội dung tĩnh của trang. Sửa chữ / ảnh tại đây, không cần đụng vào component.

export const contact = {
  phone: "0962918804",
  phoneDisplay: "0962 918 804",
  zalo: "https://zalo.me/0962918804",
  messenger: "https://m.me/100741699581069",
  facebook: "https://www.facebook.com/kientrucnoithat10plus/",
  email: "10plus.archviz@gmail.com",
  address: "Trần Phú, Hà Đông, Hà Nội",
  hours: "8:00 – 24:00 mỗi ngày",
};

export const brand = {
  name: "10+ Archviz",
  tagline: "Thiết kế nội thất & Diễn họa 3D",
};

// Menu (nút ☰). Route dạng hash: "#/" trang chủ, "#/gioi-thieu" trang giới thiệu...
export const menuLinks = [
  { label: "Trang chủ", href: "#/" },
  { label: "Dự án", href: "#/du-an" },
  { label: "Giới thiệu", href: "#/gioi-thieu" },
  { label: "Liên hệ", href: "#/lien-he" },
];

export const hero = {
  image: "/images/public5.avif",
  alt: "Phòng ăn ốp gỗ với vách kính nhìn ra rừng cây",
};

// Một "slide" là 1 ảnh tràn khung, hoặc 2 ảnh đặt cạnh nhau (half).
export type Slide =
  | { type: "full"; src: string; alt: string }
  | { type: "half"; images: [{ src: string; alt: string }, { src: string; alt: string }] };

// Mỗi dự án:
// - trang chủ: 1 màn hình (slider ảnh, "Thông tin", "Toàn màn hình")
// - trang "Dự án" (#/du-an): 1 ô trong lưới 2 cột, dùng `cover` (nếu không có thì lấy ảnh đầu tiên)
// - trang chi tiết (#/du-an/<slug>): slug chỉ dùng chữ thường không dấu và dấu gạch ngang
// Thay bằng ảnh / thông tin dự án thật của studio khi có.
export type Project = {
  slug: string;
  title: string;
  location: string;
  cover?: string;
  slides: Slide[];
  desc: string;
  info: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "nha-nghi-duong-giua-rung",
    title: "Nhà nghỉ dưỡng giữa rừng",
    location: "Nội thất nghỉ dưỡng",
    slides: [
      { type: "full", src: "/images/public5.avif", alt: "Phòng ăn ốp gỗ với vách kính lớn" },
      { type: "full", src: "/images/public4.avif", alt: "Phòng tắm đá tự nhiên mở ra hiên rừng" },
    ],
    desc: "Không gian mở hoàn toàn ra thiên nhiên: gỗ ấm phủ trần và tường, đá tối màu cho khu tắm, những vách kính lớn để rừng cây trở thành một phần của nội thất.",
    info: [
      { label: "Hạng mục", value: "Nội thất phòng ăn, phòng tắm" },
      { label: "Chất liệu", value: "Gỗ tự nhiên, đá, kính" },
      { label: "Dịch vụ", value: "Diễn họa 3D nội thất" },
    ],
  },
  {
    slug: "can-ho-japandi",
    title: "Căn hộ Japandi",
    location: "Nội thất căn hộ",
    slides: [
      { type: "full", src: "/images/step_3.jpg", alt: "Phòng ngủ Japandi hoàn thiện" },
      {
        type: "half",
        images: [
          { src: "/images/step_2.jpg", alt: "Mô hình dựng hình phòng ngủ" },
          { src: "/images/step_1.jpg", alt: "Bảng concept và mặt bằng căn hộ" },
        ],
      },
    ],
    desc: "Từ bảng concept đến phối cảnh hoàn thiện: gỗ sồi sáng màu, vòm cong mềm mại và ánh sáng gián tiếp tạo nên một phòng ngủ tĩnh lặng, ấm áp.",
    info: [
      { label: "Hạng mục", value: "Phòng ngủ master, căn hộ 2 phòng ngủ" },
      { label: "Phong cách", value: "Japandi" },
      { label: "Dịch vụ", value: "Concept, diễn họa 3D, hồ sơ kỹ thuật" },
    ],
  },
  {
    slug: "phong-khach-be-tong",
    title: "Phòng khách bê tông",
    location: "Nội thất tối giản",
    slides: [{ type: "full", src: "/images/make_it_yours.jpg", alt: "Phòng khách tường bê tông và sofa đá" }],
    desc: "Bê tông vân gỗ, đá xám và một điểm nhấn gỗ sáng — bảng vật liệu tiết chế cho một không gian trầm, tĩnh và bền vững với thời gian.",
    info: [
      { label: "Hạng mục", value: "Phòng khách, sảnh" },
      { label: "Chất liệu", value: "Bê tông, đá, gỗ" },
      { label: "Dịch vụ", value: "Diễn họa 3D nội thất" },
    ],
  },
];

// Trang "Giới thiệu": nội dung giữ nguyên từ trang cũ, chỉ sắp xếp lại
export const about = {
  opening: {
    eyebrow: "Về chúng tôi",
    lines: ["10+ Archviz không phải là thiết kế", "Đó là một cách sống mới"],
    image: "/images/background-mv_pc.jpg",
  },
  intro: {
    badge: "Hơn 1.000 dự án đã triển khai và hoàn thành",
    heading: "Điểm đến của mọi người về thiết kế",
    sub: "Một trong những đơn vị đầu tiên đi đầu về phòng thiết kế thuê ngoài.",
    cta: { label: "Nhận bảng giá", href: "https://zalo.me/0962918804" },
  },
  services: {
    heading: "Năng lực của chúng tôi",
    items: [
      {
        title: "Diễn họa 3D kiến trúc",
        image: "/images/3d_kien_truc.jpg",
        desc: "Diễn Họa 3D Kiến Trúc là công cụ mạnh mẽ giúp biến ý tưởng thiết kế thành những hình ảnh sống động và chân thực. Với công nghệ 3D tiên tiến, chúng tôi tạo ra các mô hình kiến trúc chi tiết và sắc nét, giúp bạn dễ dàng hình dung không gian và cấu trúc của công trình trước khi bắt đầu xây dựng. Dù là nhà ở, văn phòng, hay công trình công cộng, dịch vụ của chúng tôi sẽ giúp bạn thể hiện tầm nhìn và phong cách thiết kế một cách hoàn hảo.",
      },
      {
        title: "Diễn họa 3D nội thất",
        image: "/images/3d_noi_that.jpg",
        desc: "Diễn Họa 3D Nội Thất mang đến cái nhìn chân thực và sinh động về không gian sống và làm việc của bạn. Chúng tôi sử dụng công nghệ 3D tiên tiến để tái hiện chi tiết từng góc cạnh của nội thất, từ màu sắc, chất liệu cho đến ánh sáng và bố cục. Dịch vụ này giúp bạn dễ dàng trải nghiệm và điều chỉnh thiết kế nội thất theo ý muốn trước khi thực hiện, đảm bảo mỗi chi tiết đều phù hợp với phong cách và nhu cầu của bạn.",
      },
      {
        title: "Triển khai 2D kỹ thuật",
        image: "/images/2d.jpg",
        desc: "Triển Khai 2D Kỹ Thuật là bước quan trọng trong quá trình hiện thực hóa ý tưởng thiết kế thành bản vẽ chi tiết và chính xác. Chúng tôi cung cấp các bản vẽ 2D kỹ thuật, bao gồm các mặt bằng, mặt cắt và chi tiết kỹ thuật cần thiết cho quá trình thi công. Với độ chính xác cao và tuân thủ chặt chẽ các tiêu chuẩn xây dựng, dịch vụ của chúng tôi đảm bảo rằng mọi khía cạnh của dự án đều được thể hiện rõ ràng, giúp dễ dàng quản lý và thực hiện công việc.",
      },
    ],
  },
  steps: {
    heading: "Quy trình làm việc",
    items: [
      {
        title: "Gửi thông tin",
        image: "/images/step_1.jpg",
        desc: "Khách hàng gửi thông tin cho 10+ bao gồm kích thước hiện trạng công trình, nhiệm vụ thiết kế và tạm ứng 50% số tiền theo khối lượng triển khai.",
      },
      {
        title: "Thiết kế concept",
        image: "/images/step_2.jpg",
        desc: "10+ tiếp nhận thông tin, lên concept theo thông tin tiếp nhận và gửi phối cảnh 3D dạng concept cho khách hàng đúng thời gian thỏa thuận.",
      },
      {
        title: "Diễn họa phối cảnh 3D",
        image: "/images/step_3.jpg",
        desc: "10+ triển khai render xuất ảnh tĩnh hoặc 360 (nếu khách hàng đăng ký gói 360) và khách hàng hoàn thành 50% số tiền còn lại theo khối lượng triển khai.",
      },
      {
        title: "Triển khai hồ sơ kỹ thuật",
        image: "/images/step_4.jpg",
        desc: "10+ triển khai hồ sơ kỹ thuật thi công theo yêu cầu của khách hàng.",
      },
    ],
  },
  commitments: {
    heading: "3 cam kết của 10+ Archviz",
    sub: "Khám phá tất cả các lợi ích bổ sung đi kèm với việc hợp tác 10+ Archviz",
    items: [
      {
        title: "Báo giá minh bạch",
        desc: "Chúng tôi cam kết cung cấp báo giá chi tiết và minh bạch, giúp khách hàng nắm rõ mọi chi phí trước khi tiến hành bất kỳ dự án nào. Không có chi phí ẩn, mọi khoản mục đều được thể hiện rõ ràng và cụ thể.",
      },
      {
        title: "Chuẩn tiến độ",
        desc: "Thời gian là yếu tố quan trọng trong mọi dự án. Chúng tôi cam kết tuân thủ nghiêm ngặt tiến độ đã thỏa thuận, đảm bảo hoàn thành công việc đúng hạn và đáp ứng đầy đủ yêu cầu của khách hàng.",
      },
      {
        title: "Cam kết chất lượng",
        desc: "Chất lượng là tiêu chí hàng đầu của chúng tôi. Tất cả các dự án đều được thực hiện với sự tỉ mỉ và chú trọng đến từng chi tiết, đảm bảo sản phẩm cuối cùng đạt tiêu chuẩn cao nhất và mang lại sự hài lòng tối đa cho khách hàng.",
      },
    ],
  },
  team: { heading: "Đội ngũ" },
  projects: { heading: "Khám phá những thiết kế đầy cảm hứng", more: "Xem thêm các dự án" },
  closing: {
    eyebrow: "Take the next step",
    heading: "Make it yours",
    desc: "Một đơn vị thiết kế chuyên nghiệp đang chờ bạn. Đặt cuộc gọi hoặc liên hệ để nhận được tất cả thông tin và sự hỗ trợ bạn cần để biến điều đó thành hiện thực.",
    image: "/images/make_it_yours.jpg",
  },
};

export const team = [
  { name: "Nguyễn Thị Hương", role: "Creative Director", avatar: "/images/users/0_1.jpg" },
  { name: "Phạm Minh Đức", role: "Interior Architect", avatar: "/images/users/1_1.jpg" },
  { name: "Lê Thị Thuận", role: "Brand Designer", avatar: "/images/users/0_2.jpg" },
  { name: "Võ Quang Huy", role: "Interior Decorator", avatar: "/images/users/1_2.jpg" },
  { name: "Huỳnh Thanh Hà", role: "Materials Specialist", avatar: "/images/users/0_3.jpg" },
  { name: "Trương Minh Tuấn", role: "Interior Technician", avatar: "/images/users/1_3.jpg" },
  { name: "Phan Thị Ngọc", role: "Lead Designer", avatar: "/images/users/0_4.jpg" },
  { name: "Ngô Đình Quân", role: "Interior Stylist", avatar: "/images/users/1_5.jpg" },
];

export const projectHref = (p: Project) => `#/du-an/${p.slug}`;
export const projectCover = (p: Project) => {
  if (p.cover) return p.cover;
  const s = p.slides[0];
  return s.type === "full" ? s.src : s.images[0].src;
};
