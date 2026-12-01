const dialog = document.querySelector("#content-dialog");
const dialogContent = document.querySelector("#dialog-content");
const menuButton = document.querySelector("#menu-button");

const pages = {
  map: {
    eyebrow: "ĐI CÙNG NHAU",
    title: "Bản đồ & checkpoint",
    body: `<p>Thông tin checkpoint cụ thể do trưởng đoàn hoặc ban quản lý cung cấp trước chuyến đi. Đường đi trong rừng có thể thay đổi theo thời tiết và tình trạng thực địa.</p>
      <ul class="checkpoint-list">
        <li><span><b>Điểm tập kết</b>Kiểm danh, nghe phổ biến lộ trình và quy định.</span></li>
        <li><span><b>Trạm dừng suối</b>Nghỉ ngắn, bổ sung nước; không tắm nếu chưa được hướng dẫn.</span></li>
        <li><span><b>Điểm quay đầu</b>Chỉ tiếp tục khi trưởng đoàn xác nhận điều kiện an toàn.</span></li>
        <li><span><b>Trở về điểm xuất phát</b>Kiểm đếm đủ người và thu gom toàn bộ rác.</span></li>
      </ul><p><b>Gợi ý:</b> tải bản đồ offline chính thức vào điện thoại trước khi khởi hành. Portal này không thay thế bản đồ dẫn đường.</p>`
  },
  "trail-status": {
    eyebrow: "ĐỌC TRƯỚC KHI VÀO RỪNG",
    title: "Tuyến trekking có thể thay đổi",
    body: `<p>Ngày 02/11/2026, Vườn quốc gia Bù Gia Mập đăng bài về định hướng xây dựng hệ thống chỉ dẫn đường mòn. Bài viết mô tả phương án dùng dấu sơn trên cây và chia chặng để nhận diện; đây là thông tin định hướng, không xác nhận mọi lối mòn đã được đánh dấu hoặc đang mở cho khách.</p>
      <h3>Trước khi xuất phát</h3><ul><li>Gọi Vườn xác nhận tuyến đang được phép tham quan.</li><li>Hỏi thời tiết, mực nước, thời lượng, độ khó và điều kiện sức khỏe.</li><li>Xác nhận cần đăng ký, hướng dẫn viên/kiểm lâm, phương tiện và chi phí nào.</li><li>Nhờ đơn vị quản lý cung cấp lộ trình hoặc bản đồ đúng cho ngày đi.</li></ul>
      <p>Mô hình 3D trong portal là cảnh địa hình minh họa; không dùng làm bản đồ định vị hoặc để tự đi vào rừng.</p>`
  },
  "day-8km": {
    eyebrow: "BÀI TRẢI NGHIỆM ĐĂNG NĂM 2026",
    title: "Một vòng rừng gần 8 km",
    body: `<p>Một bài trải nghiệm mùa mưa năm 2026 mô tả hành trình một ngày dài gần 8 km theo cung hình chữ U: xuống khu vực suối, nghỉ và ăn trưa, rồi leo dốc trở lại điểm xuất phát. Đây là mô tả của một chuyến đi cụ thể, không phải lịch trình hoặc tuyến mở cố định cho mọi du khách.</p>
      <h3>Địa hình cần chuẩn bị</h3><ul><li>Đường trơn và dốc khi mưa; giữ nhịp vừa sức, tránh vượt người dẫn đoàn.</li><li>Bài viết mô tả có vắt mùa mưa; chuẩn bị quần áo che kín, thuốc/chất chống vắt phù hợp và hỏi hướng dẫn.</li><li>Đoạn quay lên dốc có thể đòi hỏi sức bền hơn đoạn xuống suối.</li><li>Chốt cự ly, thời gian, điều kiện thời tiết và tuyến đang mở với Vườn trước khi đi.</li></ul>
      <p>Gần 8 km là con số trong bài trải nghiệm, không phải chỉ dẫn điều hướng. Địa hình và cung đường trong portal chỉ minh họa.</p>`
  },
  guide: {
    eyebrow: "CHUẨN BỊ TRƯỚC KHI ĐI",
    title: "Cẩm nang trekking",
    body: `<h3>Trong balo</h3><ul><li>Nước uống cá nhân và đồ ăn nhẹ.</li><li>Giày có độ bám; áo mưa mỏng, quần áo khô.</li><li>Thuốc cá nhân, đèn pin, pin dự phòng và túi chống nước.</li><li>Điện thoại lưu số trưởng đoàn và thông tin y tế cần thiết.</li></ul>
      <h3>Nguyên tắc an toàn</h3><ul><li>Đăng ký tuyến và đi theo hướng dẫn viên/kiểm lâm.</li><li>Không tách đoàn, tự ý đổi lộ trình hoặc tiếp cận mép thác.</li><li>Không chạm, cho ăn, bắt hoặc mang sinh vật ra khỏi rừng.</li><li>Mang rác ra ngoài; không đốt lửa khi chưa được phép.</li><li>Nếu mưa lớn, nước suối dâng hoặc có người mệt: báo trưởng đoàn và dừng tại nơi an toàn.</li></ul>`
  },
  nature: {
    eyebrow: "QUAN SÁT MÀ KHÔNG LÀM PHIỀN",
    title: "Người khách trong rừng",
    body: `<p>Bù Gia Mập là vùng rừng thường xanh giàu đa dạng sinh học. Mỗi chuyến đi là cơ hội quan sát dấu vết của khu rừng, từ tán cây nhiều tầng đến tiếng chim và dòng nước.</p>
      <h3>Thử nhìn chậm lại</h3><ul><li>Nhìn lên tán cây: có mấy tầng lá và sắc độ xanh?</li><li>Dừng yên một phút: nghe được bao nhiêu âm thanh khác nhau?</li><li>Quan sát dấu vết tự nhiên từ xa; đừng chạm vào tổ, cây nấm hay động vật.</li></ul>
      <p>Đừng bật nhạc ngoài loa hoặc dùng đèn flash gần động vật. Nếu chưa biết một loài, chụp ảnh từ khoảng cách an toàn và hỏi hướng dẫn viên.</p>`
  },
  gallery: {
    eyebrow: "TƯ LIỆU LƯU CỤC BỘ",
    title: "Thư viện hành trình",
    body: `<p>Ảnh minh họa không đại diện cho ảnh chụp tại tuyến thực địa. Có thể thêm ảnh, video MP4 hoặc audio thuyết minh của đoàn vào thư mục <code>media/</code> và nối vào trang này.</p>
      <div class="gallery-strip"><img src="assets/forest.svg" alt="Minh họa tán rừng"><img src="assets/stream.svg" alt="Minh họa dòng suối"><img src="assets/waterfall.svg" alt="Minh họa thác nước"><img src="assets/canopy.svg" alt="Minh họa tán cây"></div>`
  },
  challenge: {
    eyebrow: "THỬ THÁCH QUAN SÁT",
    title: "Bộ thử thách của nhóm",
    body: `<p>Chọn một thử thách nhỏ ở mỗi điểm nghỉ. Không rời lối đi, không thu hái và không làm động vật hoảng sợ.</p>
      <h3>Câu hỏi nhanh · Khi gặp động vật hoang dã</h3><p>Điều nên làm là gì?</p>
      <div class="quiz-options"><button data-answer="wrong">Tiến lại gần để chụp ảnh đẹp</button><button data-answer="right">Đứng yên, giữ khoảng cách, báo hướng dẫn viên</button><button data-answer="wrong">Cho ăn để động vật ở lại</button><button data-answer="wrong">Bật đèn flash để nhìn rõ hơn</button></div>
      <p class="quiz-result" aria-live="polite"></p>
      <h3>Thử thách không cần thiết bị</h3><ul><li><b>Nhóm đi cùng nhau:</b> đếm đủ mọi người tại điểm nghỉ.</li><li><b>Quan sát tán lá:</b> nhận ra ba tầng lá, không bẻ cành.</li><li><b>Để lại rừng nguyên vẹn:</b> mang rác cá nhân ra ngoài.</li></ul>`
  },
  "dak-ka-manh": {
    eyebrow: "TRẢI NGHIỆM TỪ TƯ LIỆU CÔNG KHAI",
    title: "Suối Đắk Ka · Đồi Đắk Manh",
    body: `<p>Vườn quốc gia từng giới thiệu chương trình khám phá suối Đắk Ka, điểm nghỉ ở đồi Đắk Manh và giao lưu văn hóa với cộng đồng S'tiêng. Nội dung cũ cho biết chương trình 2 ngày 1 đêm; lịch, tuyến và dịch vụ hiện hành phải xác nhận lại trước khi đặt.</p><h3>Gợi ý hỏi ban quản lý</h3><ul><li>Tuyến còn tổ chức trong ngày dự kiến không?</li><li>Địa hình, thời gian đi bộ và phương án hạ trại mới nhất?</li><li>Dịch vụ ăn nghỉ, người hướng dẫn và vật dụng cần tự chuẩn bị?</li></ul>`
  },
  "dak-ka-luu-ly": {
    eyebrow: "TRẢI NGHIỆM TỪ TƯ LIỆU CÔNG KHAI",
    title: "Suối Đắk Ka · Thác Lưu Ly",
    body: `<p>Tư liệu giới thiệu các trải nghiệm tại suối Đắk Ka và thác Lưu Ly, có chương trình qua đêm được công bố trước đây. Khả năng tiếp cận, điều kiện dòng chảy và việc tổ chức tour thay đổi theo mùa; hãy xin xác nhận của Vườn.</p><h3>An toàn với nước</h3><ul><li>Không lội hoặc bơi khi chưa được người dẫn đoàn cho phép.</li><li>Đá ướt, mực nước và dòng chảy có thể nguy hiểm sau mưa.</li><li>Bọc kín điện thoại và đồ điện tử; không đi sát mép thác.</li></ul>`
  },
  "dak-bo": {
    eyebrow: "TRẢI NGHIỆM TỪ TƯ LIỆU CÔNG KHAI",
    title: "Giếng Trời · Thác Đắk Bô",
    body: `<p>Vườn quốc gia từng giới thiệu chương trình dài ngày tới khu vực Giếng Trời và thác Đắk Bô, kết hợp khám phá rừng, cắm trại và hoạt động cộng đồng. Đây là mô tả từ nội dung công bố trước đây, không phải thông báo tour đang mở.</p><h3>Chuyến đi dài ngày cần chốt trước</h3><ul><li>Thể lực và kinh nghiệm của từng thành viên.</li><li>Đơn vị hướng dẫn, phương án liên lạc và điểm rút lui.</li><li>Nước, thực phẩm, chỗ nghỉ và quy định về lửa.</li></ul>`
  },
  sources: {
    eyebrow: "CƠ SỞ BIÊN TẬP",
    title: "Nguồn & giới hạn thông tin",
    body: `<p>Các thông tin về hoạt động và điểm tham quan được đối chiếu với trang tin của Vườn quốc gia Bù Gia Mập. Lịch trình cũ được ghi rõ là tư liệu đã từng công bố, không xem là dịch vụ đang hoạt động.</p>
      <h3>Nguồn chính</h3><ul><li><a href="https://vuonquocgiabugiamap.vn/vi/news/Tin-tuc/Nhung-dau-son-do-giua-dai-ngan-dinh-huong-xay-dung-he-thong-chi-dan-duong-mon-Treking-tai-Vuon-quoc-gia-Bu-Gia-Map-650/" target="_blank" rel="noreferrer">Định hướng xây dựng hệ thống chỉ dẫn đường mòn trekking · 02/11/2026</a></li><li><a href="https://vuonquocgiabugiamap.vn/vi/news/Du-lich/Mot-so-loai-hinh-du-lich-tai-Vuon-Quoc-Gia-Bu-Gia-Map-189/" target="_blank" rel="noreferrer">Một số loại hình du lịch tại Vườn quốc gia</a></li><li><a href="https://vuonquocgiabugiamap.vn/vi/news/Du-lich/Bang-rung-Bu-Gia-Map-mua-mua-633/" target="_blank" rel="noreferrer">Băng rừng Bù Gia Mập mùa mưa · bài trải nghiệm có nhắc cung gần 8 km</a></li><li><a href="https://vuonquocgiabugiamap.vn/vi/about/" target="_blank" rel="noreferrer">Giới thiệu Vườn quốc gia · hệ sinh thái và đa dạng sinh học</a></li></ul>
      <p>Trang portal hoạt động offline nên các liên kết trên chỉ mở khi thiết bị có Internet. Địa hình 3D, dấu GPS và tuyến/checkpoint trong giao diện không phải dữ liệu khảo sát địa hình hoặc bản đồ định vị chính thức.</p>`
  }
};

function openPage(key) {
  const page = pages[key];
  if (!page) return;
  dialogContent.innerHTML = `<span class="dialog-eyebrow">${page.eyebrow}</span><h2 class="dialog-title">${page.title}</h2><div class="dialog-body">${page.body}</div>`;
  dialog.showModal();
  const result = dialogContent.querySelector(".quiz-result");
  dialogContent.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      result.textContent = button.dataset.answer === "right"
        ? "Đúng rồi. Hãy để động vật tự do và báo hướng dẫn viên."
        : "Thử lại nhé. Ưu tiên khoảng cách và sự yên tĩnh.";
    });
  });
}

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => openPage(button.dataset.open));
});
document.querySelectorAll("[data-route]").forEach((button) => {
  button.addEventListener("click", () => openPage(button.dataset.route));
});
menuButton.addEventListener("click", () => {
  let menu = document.querySelector(".menu-popover");
  if (menu) {
    menu.remove();
    return;
  }
  menu = document.createElement("nav");
  menu.className = "menu-popover";
  menu.setAttribute("aria-label", "Điều hướng nhanh");
  menu.innerHTML = `<button data-jump="routes">Khám phá các tuyến</button><button data-jump="map">Bản đồ địa hình 3D</button><button data-jump="challenges">Thử thách trekking</button><button data-jump="nature">Cẩm nang thiên nhiên</button><button data-jump="gallery">Thư viện hành trình</button><button data-jump="guide">Cẩm nang trekking</button>`;
  document.body.append(menu);
  menu.addEventListener("click", (event) => {
    const item = event.target.closest("[data-jump]");
    if (!item) return;
    menu.remove();
    if (item.dataset.jump === "routes") document.querySelector("#routes").scrollIntoView({ behavior: "smooth" });
    else if (item.dataset.jump === "map") document.querySelector("#map3d").scrollIntoView({ behavior: "smooth" });
    else if (item.dataset.jump === "challenges") document.querySelector("#challenges").scrollIntoView({ behavior: "smooth" });
    else openPage(item.dataset.jump);
  });
  document.addEventListener("pointerdown", function dismiss(event) {
    if (!menu.contains(event.target) && event.target !== menuButton && !menuButton.contains(event.target)) {
      menu.remove();
      document.removeEventListener("pointerdown", dismiss);
    }
  }, { once: true });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-up");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".welcome, .section-heading, .route-card, .feature-copy, .portal-item, .closing").forEach((element) => observer.observe(element));
