// =========================================================
// # TÍNH NĂNG 1: HÀM TẠO TOAST NOTIFICATION DÙNG CHUNG
// =========================================================
function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast-item ${type}`;

    let icon = "fa-circle-info";
    if (type === "success") icon = "fa-circle-check";
    if (type === "error") icon = "fa-circle-xmark";
    if (type === "warning") icon = "fa-triangle-exclamation";

    toast.innerHTML = `<i class="fa-solid ${icon} style="font-size: 1.2rem;"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3200);
}
// KHO DỮ LIỆU CÁC KHÓA HỌC 
const coursesData = {
    "cpp": {
        title: "Lập trình C++ Cơ Bản Cho Người Mới Bắt Đầu",
        lessons: [
            { 
                title: "Bài 1: Giới thiệu C++ & Cài đặt môi trường VS Code / Dev-C++", 
                video: "https://www.youtube.com/embed/j8nAHeVKL08?si=UwUuoNnnJpwFu1rG" 
            },
            { 
                title: "Bài 2: Biến, Kiểu dữ liệu & Nhập xuất cơ bản", 
                video: "https://www.youtube.com/embed/oW2r0r_i5Ps?si=1ScXdl3C3fE4tc8V" 
            },
            { 
                title: "Bài 3: Toán tử & Phép toán trong C++", 
                video: "https://www.youtube.com/embed/jigb6W35zHc?si=LChWseRZ3WSIydWZ" 
            },
            { 
                title: "Bài 4: Cấu trúc rẽ nhánh If - Else", 
                video: "https://www.youtube.com/embed/JrnQ-915czY?si=1fkQPs7HXaTIHmwv" 
            },
            { 
                title: "Bài 5: Cấu trúc lựa chọn Switch - Case", 
                video: "https://www.youtube.com/embed/J05uoTbGOvQ?si=4fYw5iLJCsMbgWK9" 
            }
        ]
    },
    "js": {
        title: "Lập Trình Web Toàn Diện Với JavaScript",
        lessons: [
            { 
                title: "Bài 1: Giới thiệu JavaScript & Cú pháp cơ bản", 
                video: "https://www.youtube.com/embed/W6NZfCO5SIk" 
            },
            { 
                title: "Bài 2: Khai báo Biến (var, let, const) & Kiểu dữ liệu", 
                video: "https://www.youtube.com/embed/PFmuCDHHpwk?si=5_1bqpRPOW4qiQ22" 
            }
        ]
    },
    "dsa": {
        title: "Cấu Trúc Dữ Liệu & Giải Thuật Ứng Dụng",
        lessons: [
            { 
                title: "Bài 1: Tổng quan về Độ phức tạp thuật toán Big-O", 
                video: "https://www.youtube.com/embed/g2o22C3CRfU" 
            },
            { 
                title: "Bài 2: Cấu trúc dữ liệu Mảng & Danh sách liên kết", 
                video: "https://www.youtube.com/embed/RBSGKlAvoiM" 
            }
        ]
    },
    "python": {
        title: "Lập Trình Python Nhập Môn Nhanh Nhất",
        lessons: [
            { 
                title: "Bài 1: Cài đặt Python & Chạy chương trình Hello World", 
                video: "https://www.youtube.com/embed/kqtD5dpn9C8" 
            },
            { 
                title: "Bài 2: Kiểu dữ liệu & Câu lệnh điều kiện trong Python", 
                video: "https://www.youtube.com/embed/rfscVS0vtbw" 
            }
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }

    // 2. Course Filter
    const filterBtns = document.querySelectorAll(".tab-btn");
    const courseCards = document.querySelectorAll(".course-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            courseCards.forEach(card => {
                if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 3. Counter Animation
    const counters = document.querySelectorAll(".counter");
    let animated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const speed = 200;
            const increment = target / speed;

            const updateCount = () => {
                const count = +counter.innerText;
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target.toLocaleString() + "+";
                }
            };
            updateCount();
        });
    };

    window.addEventListener("scroll", () => {
        if (!animated && window.scrollY < 300) {
            animateCounters();
            animated = true;
        }
    });
    animateCounters();

    // 4. Bắt buộc Đăng nhập khi ấn vào Chi tiết khóa học
    const courseDetailLinks = document.querySelectorAll('.course-card .btn-link');

    courseDetailLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const savedUser = localStorage.getItem("userLoggedIn");

            if (!savedUser) {
                e.preventDefault();
                alert("Bạn cần Đăng nhập / Đăng ký tài khoản để xem nội dung khóa học này!");
                openModal('login');
            }
        });
    });

    // 5. Modal Authentication & Auth Logic
    const authModal = document.getElementById("authModal");
    const btnLogin = document.getElementById("btnLogin");
    const btnRegister = document.getElementById("btnRegister");
    const modalClose = document.getElementById("modalClose");
    const modalOverlay = document.querySelector(".modal-overlay");
    
    const tabLoginBtn = document.getElementById("tabLoginBtn");
    const tabRegisterBtn = document.getElementById("tabRegisterBtn");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const navActions = document.querySelector(".nav-actions");

    const switchAuthTab = (type) => {
        if (type === 'login') {
            if (tabLoginBtn) tabLoginBtn.classList.add("active");
            if (tabRegisterBtn) tabRegisterBtn.classList.remove("active");
            if (loginForm) loginForm.style.display = "block";
            if (registerForm) registerForm.style.display = "none";
        } else {
            if (tabRegisterBtn) tabRegisterBtn.classList.add("active");
            if (tabLoginBtn) tabLoginBtn.classList.remove("active");
            if (registerForm) registerForm.style.display = "block";
            if (loginForm) loginForm.style.display = "none";
        }
    };

    window.openModal = (type) => {
        switchAuthTab(type);
        if (authModal) authModal.classList.add("open");
    };

    const closeModal = () => {
        if (authModal) authModal.classList.remove("open");
    };

    if (btnLogin) btnLogin.addEventListener("click", () => openModal('login'));
    if (btnRegister) btnRegister.addEventListener("click", () => openModal('register'));
    if (tabLoginBtn) tabLoginBtn.addEventListener("click", () => switchAuthTab('login'));
    if (tabRegisterBtn) tabRegisterBtn.addEventListener("click", () => switchAuthTab('register'));
    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalOverlay) modalOverlay.addEventListener("click", closeModal);

    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            // Lấy tên người dùng nhập vào
            const usernameInput = document.getElementById('loginUsername');
            const username = (usernameInput && usernameInput.value.trim()) ? usernameInput.value.trim() : "Học viên";

            // Lưu tên người dùng vào localStorage
            localStorage.setItem("userLoggedIn", username);

            // --- KHỞI TẠO HOẶC TẢI DỮ LIỆU RIÊNG CHO TỪNG USER ---
            if (!localStorage.getItem(`userXP_${username}`)) {
                // Nếu user mới chưa có XP, khởi tạo mặc định 450 XP hoặc 0 tùy ý
                localStorage.setItem(`userXP_${username}`, "450");
            }
            if (!localStorage.getItem(`userStreak_${username}`)) {
                localStorage.setItem(`userStreak_${username}`, "5");
            }

            // Đồng bộ sang biến chung nếu cần thiết cho các component khác đọc nhanh
            localStorage.setItem("userXP", localStorage.getItem(`userXP_${username}`));
            localStorage.setItem("userStreak", localStorage.getItem(`userStreak_${username}`));

            // Cập nhật lại thanh Nav giao diện người dùng
            checkUserLogin();
            
            // Đóng modal đăng nhập
            closeModal();
        });
    }

    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nameInput = document.getElementById("regName");
            const name = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : "Thành viên";
            
            localStorage.setItem("userLoggedIn", name);

            // Khởi tạo dữ liệu riêng cho tài khoản đăng ký mới
            if (!localStorage.getItem(`userXP_${name}`)) {
                localStorage.setItem(`userXP_${name}`, "450");
            }
            if (!localStorage.getItem(`userStreak_${name}`)) {
                localStorage.setItem(`userStreak_${name}`, "1");
            }

            localStorage.setItem("userXP", localStorage.getItem(`userXP_${name}`));
            localStorage.setItem("userStreak", localStorage.getItem(`userStreak_${name}`));

            checkUserLogin();
            closeModal();
            alert("Đăng ký tài khoản thành công! Chào mừng " + name);
        });
    }

    function openProfileModal() {
        const profileModal = document.getElementById("profileModal");
        const editNameInput = document.getElementById("editName");
        const avatarPreview = document.getElementById("avatarPreview");
        
        const currentName = localStorage.getItem("userLoggedIn") || "";
        const currentAvatar = localStorage.getItem("userAvatar") || "";

        if (editNameInput) editNameInput.value = currentName;
        
        if (avatarPreview) {
            if (currentAvatar) {
                avatarPreview.innerHTML = `<img src="${currentAvatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
            } else {
                avatarPreview.innerText = currentName ? currentName.charAt(0).toUpperCase() : "A";
            }
        }

        if (profileModal) profileModal.classList.add("open");
    }

    // Hàm đóng Modal Profile
    function closeProfileModal() {
        const profileModal = document.getElementById("profileModal");
        if (profileModal) profileModal.classList.remove("open");
    }

    // Bắt sự kiện bấm nút đóng hoặc overlay của Profile Modal
    const profileModalClose = document.querySelector("#profileModal .modal-close");
    const profileModalOverlay = document.querySelector("#profileModal .modal-overlay");
    if (profileModalClose) profileModalClose.addEventListener("click", closeProfileModal);
    if (profileModalOverlay) profileModalOverlay.addEventListener("click", closeProfileModal);

    function checkUserLogin() {
    const savedUser = localStorage.getItem("userLoggedIn");
    const savedAvatar = localStorage.getItem("userAvatar");
    
    if (savedUser && navActions) {
        const avatarContent = savedAvatar 
            ? `<img src="${savedAvatar}" class="user-avatar-img">` 
            : savedUser.charAt(0).toUpperCase();

        // Kiểm tra trạng thái dark mode hiện tại để hiển thị icon tương ứng
        const isDark = document.body.classList.contains('dark-mode');
        const themeIconClass = isDark ? 'fa-sun' : 'fa-moon';

        navActions.innerHTML = `
            <button id="themeToggleBtn" class="theme-toggle-btn" title="Chuyển chế độ Sáng/Tối">
                <i class="fa-solid ${themeIconClass}"></i>
            </button>
            <div class="user-dropdown-wrapper">
                <div class="user-profile-nav" id="userMenuBtn">
                    <div class="user-avatar" id="navUserAvatar">${avatarContent}</div>
                    <span class="user-name-text">${savedUser}</span>
                    <i class="fa-solid fa-chevron-down dropdown-arrow"></i>
                </div>

                <div class="user-dropdown-menu" id="userDropdown">
                    <div class="dropdown-header">
                        <strong>${savedUser}</strong>
                        <small>Học viên LCLearn</small>
                    </div>
                    <a href="dashboard.html" class="dropdown-item">
                        <i class="fa-solid fa-chart-line"></i> Dashboard cá nhân
                    </a>
                    <hr class="dropdown-divider">
                    <a href="javascript:void(0)" class="dropdown-item" id="btnEditProfile">
                        <i class="fa-solid fa-user-pen"></i> Chỉnh sửa hồ sơ
                    </a>
                    
                    <!-- THAY ĐỔI TẠI ĐÂY: Thêm mục Nuôi Pet Lập Trình -->
                    <a href="javascript:void(0)" class="dropdown-item" id="btnOpenPet">
                        <i class="fa-solid fa-paw"></i> Nuôi Pet Lập Trình
                    </a>

                    <a href="#ranking" class="dropdown-item">
                        <i class="fa-solid fa-trophy"></i> Thành tích của tôi
                    </a>
                    <hr class="dropdown-divider">
                    <a href="javascript:void(0)" class="dropdown-item logout-item" id="btnLogout">
                        <i class="fa-solid fa-right-from-bracket"></i> Đăng xuất
                    </a>
                </div>
            </div>
        `;

            const userMenuBtn = document.getElementById("userMenuBtn");
            const userDropdown = document.getElementById("userDropdown");

            userMenuBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                userDropdown.classList.toggle("show");
            });

            document.addEventListener("click", () => {
                if (userDropdown) userDropdown.classList.remove("show");
            });

            const btnLogout = document.getElementById("btnLogout");
            if (btnLogout) {
                btnLogout.addEventListener("click", () => {
                    // Chỉ xóa tên đăng nhập hiện tại nếu muốn bắt đăng nhập lại, 
                    // nhưng nếu muốn giữ profile trên máy tính này thì chỉ cần load lại trang:
                    localStorage.removeItem("userLoggedIn"); 
                    location.reload();
                });
            }

            const btnEditProfile = document.getElementById("btnEditProfile");
            const btnChangeAvatar = document.getElementById("btnChangeAvatar");
            const btnOpenPet = document.getElementById("btnOpenPet");

            if (btnEditProfile) btnEditProfile.addEventListener("click", openProfileModal);
            if (btnChangeAvatar) btnChangeAvatar.addEventListener("click", openProfileModal);
            if (btnOpenPet) btnOpenPet.addEventListener("click", openPetModal);
        }
    }

    checkUserLogin();

    // 6. Xử lý Tải khóa học động cho trang course-detail.html
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('id') || 'cpp';
    const currentCourse = coursesData[courseId];

    if (currentCourse && document.querySelector(".sidebar-playlist")) {
        document.title = currentCourse.title + " - LCLearn";

        const lessonListContainer = document.querySelector(".lesson-list");
        if (lessonListContainer) {
            lessonListContainer.innerHTML = "";

            currentCourse.lessons.forEach((lesson, index) => {
                const isActive = index === 0 ? "active" : "";
                const lessonItem = document.createElement("li");
                lessonItem.className = `lesson-item ${isActive}`;
                lessonItem.innerHTML = `
                    <a href="javascript:void(0)" class="lesson-link" data-video="${lesson.video}" data-title="${lesson.title}">
                        <i class="fa-regular fa-circle-play"></i>
                        <span>${lesson.title}</span>
                    </a>
                `;
                lessonListContainer.appendChild(lessonItem);
            });
        }

        const firstLesson = currentCourse.lessons[0];
        const mainVideo = document.getElementById("mainVideo");
        const lessonTitle = document.querySelector(".lesson-header h2");

        if (firstLesson) {
            if (mainVideo) mainVideo.src = firstLesson.video;
            if (lessonTitle) lessonTitle.innerText = firstLesson.title;
        }

        document.querySelectorAll(".lesson-link").forEach(link => {
            link.addEventListener("click", function(e) {
                e.preventDefault();
                const videoUrl = this.getAttribute("data-video");
                const titleText = this.getAttribute("data-title");

                if (videoUrl && mainVideo) mainVideo.src = videoUrl;
                if (titleText && lessonTitle) lessonTitle.innerText = titleText;

                document.querySelectorAll(".lesson-item").forEach(item => item.classList.remove("active"));
                this.parentElement.classList.add("active");
            });
        });
    }

    // 7. Chatbot Widget Logic
    const chatToggleBtn = document.getElementById("chatToggleBtn");
    const chatCloseBtn = document.getElementById("chatCloseBtn");
    const chatBox = document.getElementById("chatBox");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    if (chatToggleBtn && chatBox) {
        chatToggleBtn.addEventListener("click", () => chatBox.classList.toggle("open"));
    }

    if (chatCloseBtn && chatBox) {
        chatCloseBtn.addEventListener("click", () => chatBox.classList.remove("open"));
    }

    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const userMsg = chatInput.value.trim();
            if (!userMsg) return;

            appendMessage(userMsg, "user");
            chatInput.value = "";

            setTimeout(() => {
                const botReply = getBotResponse(userMsg);
                appendMessage(botReply, "bot");
            }, 600);
        });
    }

    function appendMessage(text, sender) {
        if (!chatMessages) return;
        const msgDiv = document.createElement("div");
        msgDiv.classList.add("message", sender);
        msgDiv.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getBotResponse(input) {
        const text = input.toLowerCase();
        if (text.includes("chào") || text.includes("hi") || text.includes("hello")) {
            return "Chào bạn! Chúc bạn một ngày học tập hiệu quả!";
        } else if (text.includes("khóa học") || text.includes("khoa hoc")) {
            return "LCLearn cung cấp các khóa học C++, JavaScript, Python và DSA từ cơ bản đến nâng cao. Bạn quan tâm ngôn ngữ nào?";
        } else {
            return "Cảm ơn câu hỏi của bạn. Ban quản trị sẽ sớm hồi đáp chi tiết hơn qua email!";
        }
    }

    // 8. Xử lý tải ảnh và Lưu hồ sơ
    const avatarInput = document.getElementById("avatarInput");
    const avatarPreview = document.getElementById("avatarPreview");
    const profileForm = document.getElementById("profileForm");
    let uploadedAvatarBase64 = localStorage.getItem("userAvatar") || "";

    if (avatarInput) {
        avatarInput.addEventListener("change", function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    uploadedAvatarBase64 = evt.target.result;
                    if (avatarPreview) {
                        avatarPreview.innerHTML = `<img src="${uploadedAvatarBase64}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if (profileForm) {
        profileForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const editNameInput = document.getElementById("editName");
            const newName = editNameInput ? editNameInput.value.trim() : "";

            if (newName) {
                // Lưu tên mới vào localStorage
                localStorage.setItem("userLoggedIn", newName);
                localStorage.setItem("userSavedName", newName);
            }
            if (uploadedAvatarBase64) {
                localStorage.setItem("userAvatar", uploadedAvatarBase64);
            }

            // Cập nhật lại giao diện Nav ngay lập tức
            checkUserLogin();

            // Đóng modal profile
            closeProfileModal();

            alert("Cập nhật hồ sơ thành công!");
        });
    }
    // Xử lý bật/tắt Chế độ Sáng / Tối (Dark Mode)
    // Function cập nhật giao diện và icon theo trạng thái theme
    function setTheme(isDark) {
        if (isDark) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
        
        // Cập nhật icon trên tất cả các nút đổi theme (nếu có)
        const toggleBtns = document.querySelectorAll('#themeToggle, #themeToggleBtn');
        toggleBtns.forEach(btn => {
            const icon = btn.querySelector('i');
            if (icon) {
                if (isDark) {
                    icon.className = 'fa-solid fa-sun';
                } else {
                    icon.className = 'fa-solid fa-moon';
                }
            }
        });
    }

    // Khởi tạo Theme khi tải trang
    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        setTheme(savedTheme === 'dark');
    }

    // Gọi khởi tạo ngay khi tải trang
    initTheme();

    // Lắng nghe sự kiện click trên toàn document (Event Delegation)
    // Cách này giúp nút bấm vẫn hoạt động ngay cả khi navActions bị thay đổi HTML sau khi đăng nhập
    document.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('#themeToggle, #themeToggleBtn');
        if (toggleBtn) {
            const isCurrentlyDark = document.body.classList.contains('dark-mode');
            setTheme(!isCurrentlyDark);
        }
    });
});
let board = [];
let score = 0;

function openGame(title) {
    document.getElementById('gameModal').classList.add('open');
    init2048();
}

function closeGameModal() {
    document.getElementById('gameModal').classList.remove('open');
}

// Khởi tạo bàn chơi 4x4
function init2048() {
    board = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ];
    score = 0;
    
    // Ẩn lớp phủ Game Over khi chơi mới
    const overlay = document.getElementById('gameOverOverlay');
    if (overlay) overlay.style.display = 'none';

    spawnTile();
    spawnTile();
    render2048();
}

function spawnTile() {
    let emptyCells = [];
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            if (board[r][c] === 0) emptyCells.push({r, c});
        }
    }
    if (emptyCells.length > 0) {
        let rand = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        board[rand.r][rand.c] = Math.random() < 0.9 ? 2 : 4;
    }
}

function render2048() {
    const grid = document.getElementById('grid2048');
    document.getElementById('score2048').innerText = score;
    grid.innerHTML = '';
    
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            let val = board[r][c];
            let cell = document.createElement('div');
            cell.className = 'cell-2048';
            if (val > 0) {
                cell.setAttribute('data-val', val);
                cell.innerText = val;
            }
            grid.appendChild(cell);
        }
    }
}

// Bắt sự kiện phím mũi tên
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('gameModal');
    if (!modal || !modal.classList.contains('open')) return;
    
    // Nếu đang hiện Game Over thì ngưng di chuyển
    const overlay = document.getElementById('gameOverOverlay');
    if (overlay && overlay.style.display === 'flex') return;

    let moved = false;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'ArrowLeft') moved = moveLeft();
        if (e.key === 'ArrowRight') moved = moveRight();
        if (e.key === 'ArrowUp') moved = moveUp();
        if (e.key === 'ArrowDown') moved = moveDown();

        if (moved) {
            spawnTile();
            render2048();

            // Kiểm tra xem đã hết nước đi (Game Over) chưa
            if (checkGameOver()) {
                if (overlay) overlay.style.display = 'flex';
            }
        }
    }
});

// Hàm kiểm tra hết nước đi
function checkGameOver() {
    // 1. Còn ô trống thì chưa thua
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            if (board[r][c] === 0) return false;
        }
    }

    // 2. Còn 2 ô nằm cạnh nhau theo hàng ngang trùng giá trị thì chưa thua
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 3; c++) {
            if (board[r][c] === board[r][c + 1]) return false;
        }
    }

    // 3. Còn 2 ô nằm cạnh nhau theo hàng dọc trùng giá trị thì chưa thua
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
            if (board[r][c] === board[r + 1][c]) return false;
        }
    }

    // Hết ô trống và không còn nước gộp -> GAME OVER
    return true;
}

function slide(row) {
    let arr = row.filter(val => val);
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i + 1]) {
            arr[i] *= 2;
            score += arr[i];
            arr[i + 1] = 0;
        }
    }
    arr = arr.filter(val => val);
    while (arr.length < 4) arr.push(0);
    return arr;
}

function moveLeft() {
    let changed = false;
    for (let r = 0; r < 4; r++) {
        let newRow = slide(board[r]);
        if (JSON.stringify(board[r]) !== JSON.stringify(newRow)) changed = true;
        board[r] = newRow;
    }
    return changed;
}

function moveRight() {
    let changed = false;
    for (let r = 0; r < 4; r++) {
        let reversed = [...board[r]].reverse();
        let newRow = slide(reversed).reverse();
        if (JSON.stringify(board[r]) !== JSON.stringify(newRow)) changed = true;
        board[r] = newRow;
    }
    return changed;
}

function moveUp() {
    let changed = false;
    for (let c = 0; c < 4; c++) {
        let col = [board[0][c], board[1][c], board[2][c], board[3][c]];
        let newCol = slide(col);
        for (let r = 0; r < 4; r++) {
            if (board[r][c] !== newCol[r]) changed = true;
            board[r][c] = newCol[r];
        }
    }
    return changed;
}

function moveDown() {
    let changed = false;
    for (let c = 0; c < 4; c++) {
        let col = [board[3][c], board[2][c], board[1][c], board[0][c]];
        let newCol = slide(col);
        for (let r = 0; r < 4; r++) {
            if (board[3 - r][c] !== newCol[r]) changed = true;
            board[3 - r][c] = newCol[r];
        }
    }
    return changed;
}




// =========================================================
// LOGIC GAME RẮN SĂN MỒI (SNAKE GAME)
// =========================================================
let snake = [];
let food = { x: 0, y: 0 };
let dx = 20;
let dy = 0;
let snakeScore = 0;
let snakeGameInterval = null;
const gridSize = 20;
const tileCount = 20;

function openSnakeGame() {
    const modal = document.getElementById('snakeModal');
    if (modal) {
        modal.classList.add('open');
        initSnake();
    }
}

function closeSnakeModal() {
    const modal = document.getElementById('snakeModal');
    if (modal) {
        modal.classList.remove('open');
        clearInterval(snakeGameInterval);
    }
}

function initSnake() {
    snake = [
        { x: 160, y: 200 },
        { x: 140, y: 200 },
        { x: 120, y: 200 }
    ];
    dx = 20;
    dy = 0;
    snakeScore = 0;

    const overlay = document.getElementById('snakeGameOverOverlay');
    if (overlay) overlay.style.display = 'none';

    spawnSnakeFood();
    clearInterval(snakeGameInterval);
    snakeGameInterval = setInterval(gameLoopSnake, 100);
}

function spawnSnakeFood() {
    food.x = Math.floor(Math.random() * tileCount) * gridSize;
    food.y = Math.floor(Math.random() * tileCount) * gridSize;
}

function gameLoopSnake() {
    if (checkSnakeGameOver()) {
        clearInterval(snakeGameInterval);
        const overlay = document.getElementById('snakeGameOverOverlay');
        if (overlay) overlay.style.display = 'flex';
        return;
    }

    moveSnake();
    drawSnakeGame();
}

function moveSnake() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    // Kiểm tra ăn mồi
    if (head.x === food.x && head.y === food.y) {
        snakeScore += 10;
        document.getElementById('snakeScore').innerText = snakeScore;
        spawnSnakeFood();
    } else {
        snake.pop();
    }
}

function checkSnakeGameOver() {
    const head = snake[0];

    // Tông tường
    if (head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400) return true;

    // Tự cắn đuôi
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) return true;
    }

    return false;
}

function drawSnakeGame() {
    const canvas = document.getElementById('snakeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Xóa nền
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Vẽ mồi
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(food.x + gridSize / 2, food.y + gridSize / 2, gridSize / 2 - 2, 0, Math.PI * 2);
    ctx.fill();

    // Vẽ rắn
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#22c55e' : '#4ade80';
        ctx.fillRect(segment.x + 1, segment.y + 1, gridSize - 2, gridSize - 2);
    });
}

// Điều khiển phím cho Rắn
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('snakeModal');
    if (!modal || !modal.classList.contains('open')) return;

    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();

        if (e.key === 'ArrowLeft' && dx === 0) { dx = -gridSize; dy = 0; }
        if (e.key === 'ArrowUp' && dy === 0) { dx = 0; dy = -gridSize; }
        if (e.key === 'ArrowRight' && dx === 0) { dx = gridSize; dy = 0; }
        if (e.key === 'ArrowDown' && dy === 0) { dx = 0; dy = gridSize; }
    }
});
// =========================================================
// GAME 3: CỜ CARO (TIC-TAC-TOE)
// =========================================================
let caroBoardState = ['', '', '', '', '', '', '', '', ''];
let caroPlayer = 'X';
let caroActive = true;

function openCaroGame() {
    document.getElementById('caroModal').classList.add('open');
    initCaro();
}
function closeCaroModal() {
    document.getElementById('caroModal').classList.remove('open');
}
function initCaro() {
    caroBoardState = ['', '', '', '', '', '', '', '', ''];
    caroPlayer = 'X';
    caroActive = true;
    document.getElementById('caroStatus').innerHTML = 'Lượt của người chơi <b style="color:#ef4444">X</b>';
    renderCaro();
}
function renderCaro() {
    const board = document.getElementById('caroBoard');
    board.innerHTML = '';
    caroBoardState.forEach((val, index) => {
        const cell = document.createElement('div');
        cell.className = `caro-cell ${val.toLowerCase()}`;
        cell.innerText = val;
        cell.onclick = () => handleCaroClick(index);
        board.appendChild(cell);
    });
}
function handleCaroClick(index) {
    if (caroBoardState[index] !== '' || !caroActive) return;
    caroBoardState[index] = caroPlayer;
    renderCaro();
    if (checkCaroWin()) {
        document.getElementById('caroStatus').innerHTML = `<b style="color: #22c55e;">Người chơi ${caroPlayer} đã CHẤN THẮNG! 🎉</b>`;
        caroActive = false;
        return;
    }
    if (!caroBoardState.includes('')) {
        document.getElementById('caroStatus').innerHTML = '<b>Kết quả Hòa! 🤝</b>';
        caroActive = false;
        return;
    }
    caroPlayer = caroPlayer === 'X' ? 'O' : 'X';
    const color = caroPlayer === 'X' ? '#ef4444' : '#2563eb';
    document.getElementById('caroStatus').innerHTML = `Lượt của người chơi <b style="color:${color}">${caroPlayer}</b>`;
}
function checkCaroWin() {
    const wins = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];
    return wins.some(comb => {
        return comb.every(i => caroBoardState[i] === caroPlayer);
    });
}

// =========================================================
// GAME 4: LẬT HÌNH GHI NHỚ (MEMORY MATCH)
// =========================================================
const memoryIcons = ['fa-code', 'fa-bug', 'fa-terminal', 'fa-database', 'fa-laptop-code', 'fa-file-code', 'fa-keyboard', 'fa-robot'];
let memoryCards = [];
let flippedCards = [];
let memoryMoves = 0;
let matchedPairs = 0;

function openMemoryGame() {
    document.getElementById('memoryModal').classList.add('open');
    initMemory();
}
function closeMemoryModal() {
    document.getElementById('memoryModal').classList.remove('open');
}
function initMemory() {
    memoryMoves = 0;
    matchedPairs = 0;
    flippedCards = [];
    document.getElementById('memoryMoves').innerText = '0';
    memoryCards = [...memoryIcons, ...memoryIcons].sort(() => Math.random() - 0.5);
    renderMemory();
}
function renderMemory() {
    const board = document.getElementById('memoryBoard');
    board.innerHTML = '';
    memoryCards.forEach((icon, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.index = index;
        card.innerHTML = `<i class="fa-solid ${icon}" style="display:none;"></i><i class="fa-solid fa-question"></i>`;
        card.onclick = () => flipMemoryCard(card, icon, index);
        board.appendChild(card);
    });
}
function flipMemoryCard(card, icon, index) {
    if (flippedCards.length >= 2 || card.classList.contains('flipped')) return;
    
    card.classList.add('flipped');
    card.innerHTML = `<i class="fa-solid ${icon}"></i>`;
    flippedCards.push({ card, icon, index });

    if (flippedCards.length === 2) {
        memoryMoves++;
        document.getElementById('memoryMoves').innerText = memoryMoves;
        const [first, second] = flippedCards;
        if (first.icon === second.icon) {
            matchedPairs++;
            flippedCards = [];
            if (matchedPairs === memoryIcons.length) {
                setTimeout(() => alert(`Hoàn thành xuất sắc sau ${memoryMoves} lượt lật!`), 300);
            }
        } else {
            setTimeout(() => {
                first.card.classList.remove('flipped');
                first.card.innerHTML = `<i class="fa-solid fa-question"></i>`;
                second.card.classList.remove('flipped');
                second.card.innerHTML = `<i class="fa-solid fa-question"></i>`;
                flippedCards = [];
            }, 800);
        }
    }
}

// =========================================================
// GAME 5: FLAPPY BIRD
// =========================================================
let bird = { x: 50, y: 150, velocity: 0, gravity: 0.6, jump: -8 };
let pipes = [];
let flappyScore = 0;
let flappyInterval = null;

function openFlappyGame() {
    document.getElementById('flappyModal').classList.add('open');
    initFlappy();
}
function closeFlappyModal() {
    document.getElementById('flappyModal').classList.remove('open');
    clearInterval(flappyInterval);
}
function initFlappy() {
    bird = { x: 50, y: 150, velocity: 0, gravity: 0.6, jump: -8 };
    pipes = [];
    flappyScore = 0;
    document.getElementById('flappyGameOverOverlay').style.display = 'none';
    clearInterval(flappyInterval);
    flappyInterval = setInterval(gameLoopFlappy, 20);
}
function gameLoopFlappy() {
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    // Sinh ống chướng ngại vật
    if (pipes.length === 0 || pipes[pipes.length - 1].x < 200) {
        let gap = 120;
        let topHeight = Math.floor(Math.random() * 200) + 30;
        pipes.push({ x: 360, top: topHeight, bottom: 480 - topHeight - gap, passed: false });
    }

    pipes.forEach(pipe => pipe.x -= 2);

    // Xóa ống ra khỏi màn hình
    if (pipes.length > 0 && pipes[0].x < -60) pipes.shift();

    // Kiểm tra va chạm
    const canvas = document.getElementById('flappyCanvas');
    if (bird.y > canvas.height || bird.y < 0) return flappyGameOver();

    pipes.forEach(pipe => {
        if (bird.x + 15 > pipe.x && bird.x - 15 < pipe.x + 50) {
            if (bird.y - 15 < pipe.top || bird.y + 15 > canvas.height - pipe.bottom) {
                flappyGameOver();
            }
        }
        if (!pipe.passed && pipe.x < bird.x) {
            pipe.passed = true;
            flappyScore++;
        }
    });

    drawFlappy();
}
function flappyGameOver() {
    clearInterval(flappyInterval);
    document.getElementById('flappyFinalScore').innerText = flappyScore;
    document.getElementById('flappyGameOverOverlay').style.display = 'flex';
}
function drawFlappy() {
    const canvas = document.getElementById('flappyCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Vẽ phông nền bầu trời
    ctx.fillStyle = '#70c5ce';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Vẽ ống
    ctx.fillStyle = '#22c55e';
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, 50, pipe.top);
        ctx.fillRect(pipe.x, canvas.height - pipe.bottom, 50, pipe.bottom);
    });

    // Vẽ chú chim
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(bird.x, bird.y, 15, 0, Math.PI * 2);
    ctx.fill();

    // In điểm
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Roboto';
    ctx.fillText(`Điểm: ${flappyScore}`, 20, 40);
}

// Bắt phím Space để bay
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('flappyModal');
    if (modal && modal.classList.contains('open') && e.code === 'Space') {
        e.preventDefault();
        bird.velocity = bird.jump;
    }
});
// =========================================================
// GAME 6: ĐUA XE SIÊU TỐC
// =========================================================
let carPlayer = { x: 150, y: 380, w: 40, h: 70 };
let carEnemies = [];
let carScore = 0;
let carInterval = null;

function openCarGame() {
    document.getElementById('carModal').classList.add('open');
    initCar();
}
function closeCarModal() {
    document.getElementById('carModal').classList.remove('open');
    clearInterval(carInterval);
}
function initCar() {
    carPlayer.x = 160;
    carEnemies = [];
    carScore = 0;
    document.getElementById('carGameOverOverlay').style.display = 'none';
    clearInterval(carInterval);
    carInterval = setInterval(gameLoopCar, 20);
}
function gameLoopCar() {
    // Sinh xe cản đường
    if (Math.random() < 0.03) {
        let laneX = Math.floor(Math.random() * 3) * 100 + 40;
        carEnemies.push({ x: laneX, y: -80, w: 40, h: 70, speed: Math.random() * 2 + 4 });
    }

    carEnemies.forEach(enemy => enemy.y += enemy.speed);

    // Kiểm tra đâm xe
    for (let enemy of carEnemies) {
        if (carPlayer.x < enemy.x + enemy.w &&
            carPlayer.x + carPlayer.w > enemy.x &&
            carPlayer.y < enemy.y + enemy.h &&
            carPlayer.y + carPlayer.h > enemy.y) {
            clearInterval(carInterval);
            document.getElementById('carFinalScore').innerText = carScore;
            document.getElementById('carGameOverOverlay').style.display = 'flex';
            return;
        }
    }

    // Xóa xe đi quá màn hình và cộng điểm
    if (carEnemies.length > 0 && carEnemies[0].y > 480) {
        carEnemies.shift();
        carScore += 10;
    }

    drawCar();
}
function drawCar() {
    const canvas = document.getElementById('carCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Vẽ đường đua
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#ffffff';
    ctx.setLineDash([20, 20]);
    ctx.beginPath();
    ctx.moveTo(120, 0); ctx.lineTo(120, 480);
    ctx.moveTo(240, 0); ctx.lineTo(240, 480);
    ctx.stroke();

    // Vẽ xe người chơi
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(carPlayer.x, carPlayer.y, carPlayer.w, carPlayer.h);

    // Vẽ xe cản đường
    ctx.fillStyle = '#ef4444';
    carEnemies.forEach(e => ctx.fillRect(e.x, e.y, e.w, e.h));

    // Điểm
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px Roboto';
    ctx.fillText(`Điểm: ${carScore}`, 20, 35);
}

document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('carModal');
    if (modal && modal.classList.contains('open')) {
        if (e.key === 'ArrowLeft' && carPlayer.x > 30) carPlayer.x -= 40;
        if (e.key === 'ArrowRight' && carPlayer.x < 290) carPlayer.x += 40;
    }
});

// =========================================================
// GAME 7: HỨNG TÁO
// =========================================================
let basket = { x: 140, y: 430, w: 80, h: 20 };
let apples = [];
let catchScore = 0;
let catchLives = 3;
let catchInterval = null;

function openCatchGame() {
    document.getElementById('catchModal').classList.add('open');
    initCatch();
}
function closeCatchModal() {
    document.getElementById('catchModal').classList.remove('open');
    clearInterval(catchInterval);
}
function initCatch() {
    basket.x = 140;
    apples = [];
    catchScore = 0;
    catchLives = 3;
    document.getElementById('catchGameOverOverlay').style.display = 'none';
    clearInterval(catchInterval);
    catchInterval = setInterval(gameLoopCatch, 20);
}
function gameLoopCatch() {
    if (Math.random() < 0.03) {
        apples.push({ x: Math.random() * 320 + 10, y: -20, r: 12, speed: Math.random() * 2 + 3 });
    }

    apples.forEach(apple => apple.y += apple.speed);

    // Kiểm tra hứng được táo
    for (let i = apples.length - 1; i >= 0; i--) {
        let a = apples[i];
        if (a.y + a.r >= basket.y && a.x >= basket.x && a.x <= basket.x + basket.w) {
            catchScore += 5;
            apples.splice(i, 1);
        } else if (a.y > 480) {
            catchLives--;
            apples.splice(i, 1);
            if (catchLives <= 0) {
                clearInterval(catchInterval);
                document.getElementById('catchFinalScore').innerText = catchScore;
                document.getElementById('catchGameOverOverlay').style.display = 'flex';
                return;
            }
        }
    }

    drawCatch();
}
function drawCatch() {
    const canvas = document.getElementById('catchCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Vẽ giỏ hứng
    ctx.fillStyle = '#eab308';
    ctx.fillRect(basket.x, basket.y, basket.w, basket.h);

    // Vẽ quả táo
    ctx.fillStyle = '#ef4444';
    apples.forEach(a => {
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
    });

    // Vẽ thông tin điểm & mạng
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 18px Roboto';
    ctx.fillText(`Táo: ${catchScore}`, 20, 30);
    ctx.fillText(`Mạng còn: ${'❤️'.repeat(catchLives)}`, 200, 30);
}

document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('catchModal');
    if (modal && modal.classList.contains('open')) {
        if (e.key === 'ArrowLeft' && basket.x > 0) basket.x -= 30;
        if (e.key === 'ArrowRight' && basket.x < 280) basket.x += 30;
    }
});

// =========================================================
// GAME 8: BẮN MỤC TIÊU TỐC ĐỘ
// =========================================================
let targetScore = 0;
let targetTime = 30;
let targetTimerInterval = null;

function openTargetGame() {
    document.getElementById('targetModal').classList.add('open');
    initTarget();
}
function closeTargetModal() {
    document.getElementById('targetModal').classList.remove('open');
    clearInterval(targetTimerInterval);
}
function initTarget() {
    targetScore = 0;
    targetTime = 30;
    document.getElementById('targetScore').innerText = '0';
    document.getElementById('targetTimer').innerText = '30';
    
    clearInterval(targetTimerInterval);
    targetTimerInterval = setInterval(() => {
        targetTime--;
        document.getElementById('targetTimer').innerText = targetTime;
        if (targetTime <= 0) {
            clearInterval(targetTimerInterval);
            alert(`Hết giờ! Tổng điểm bắn trúng của bạn: ${targetScore}`);
        }
    }, 1000);

    spawnTargetCircle();
}
function spawnTargetCircle() {
    const board = document.getElementById('targetBoard');
    if (!board) return;
    board.innerHTML = '';

    if (targetTime <= 0) return;

    const circle = document.createElement('div');
    const size = Math.floor(Math.random() * 30) + 30; // 30px - 60px
    const x = Math.floor(Math.random() * (board.clientWidth - size));
    const y = Math.floor(Math.random() * (board.clientHeight - size));

    circle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: #ef4444;
        border: 4px solid #fca5a5;
        border-radius: 50%;
        cursor: pointer;
        transition: transform 0.1s;
    `;

    circle.onclick = () => {
        targetScore += 10;
        document.getElementById('targetScore').innerText = targetScore;
        spawnTargetCircle();
    };

    board.appendChild(circle);
}

// ==================== POKEMON DATASET ====================
const POKEMON_DATASET = {
    pikachu: {
        speciesName: "Pikachu",
        stages: [
            { level: 1, name: "Pichu Coder", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/172.gif", quotes: ["Pika pika!", "Em sẵn sàng học code!"] },
            { level: 2, name: "Pikachu Dev", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/25.gif", quotes: ["Pikachu! Bug ở đâu?", "⚡ Chạy code cực nhanh!"] },
            { level: 3, name: "Raichu Senior", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/26.gif", quotes: ["Senior rồi nhé!", "Mọi thuật toán đều là chuyện nhỏ."] },
            { level: 4, name: "Mega Raichu X", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/shiny/26.gif", quotes: ["Sức mạnh điện năng bùng nổ!⚡"] },
            { level: 4, name: "Mega Raichu Y", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/26.gif", quotes: ["Trí tuệ tối thượng, tối ưu thuật toán!🧠"] }
        ]
    },
    charmander: {
        speciesName: "Charmander",
        stages: [
            { level: 1, name: "Charmander Junior", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/4.gif", quotes: ["Char! Chữa bug nhiệt tình!", "Lửa nhiệt huyết code! 🔥"] },
            { level: 2, name: "Charmeleon Mid", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/5.gif", quotes: ["Sức nóng lập trình tăng cao!"] },
            { level: 3, name: "Charizard Lead", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/6.gif", quotes: ["Cân mọi dự án lớn! 🔥"] },
            { level: 4, name: "Mega Charizard X", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/shiny/6.gif", quotes: ["Ngọn lửa rồng xanh bất diệt! 🐉"] },
            { level: 4, name: "Mega Charizard Y", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/6.gif", quotes: ["Bay cao cùng công nghệ! ✈️"] }
        ]
    },
    bulbasaur: {
        speciesName: "Bulbasaur",
        stages: [
            { level: 1, name: "Bulbasaur Intern", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/1.gif", quotes: ["Bulba! Code bền vững!", "Ươm mầm tài năng 🌱"] },
            { level: 2, name: "Ivysaur Coder", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/2.gif", quotes: ["Kiến thức đang lớn dần!"] },
            { level: 3, name: "Venusaur Architect", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/3.gif", quotes: ["Cấu trúc hệ thống vững chắc! 🌿"] },
            { level: 4, name: "Mega Venusaur X", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/shiny/3.gif", quotes: ["Sức mạnh thiên nhiên tối thượng! 🌺"] },
            { level: 4, name: "Mega Venusaur Y", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/3.gif", quotes: ["Tối ưu hóa xanh 100%! 🍃"] }
        ]
    },
    squirtle: {
        speciesName: "Squirtle",
        stages: [
            { level: 1, name: "Squirtle Tester", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/7.gif", quotes: ["Squirtle! Clean code!", "Xịt sạch mọi bug! 💧"] },
            { level: 2, name: "Wartortle QA", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/8.gif", quotes: ["Test case mượt mà!"] },
            { level: 3, name: "Blastoise Manager", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/9.gif", quotes: ["Bắn tan deadline! 🌊"] },
            { level: 4, name: "Mega Blastoise X", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/shiny/9.gif", quotes: ["Tháo pháo hạng nặng! 🌊"] },
            { level: 4, name: "Mega Blastoise Y", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/9.gif", quotes: ["Sức mạnh dòng nước chảy tràn! 💦"] }
        ]
    }
};

// Dữ liệu Pet mặc định
let petData = JSON.parse(localStorage.getItem('myPet')) || {
    species: 'pikachu', // Loại Pokémon được chọn
    name: "Pichu Coder",
    level: 1,
    xp: 0,
    maxXp: 100,
    hunger: 80,
    happy: 70,
    megaForm: null
};

// --- ĐỔI LOẠI POKÉMON ---
function switchPokemon(speciesKey) {
    if (!POKEMON_DATASET[speciesKey]) return;
    
    petData.species = speciesKey;
    petData.megaForm = null; // Reset dạng Mega khi chuyển loài
    
    speakRandomQuote(`Đã chọn Pokémon mới: ${POKEMON_DATASET[speciesKey].speciesName}! 🎉`);
    updatePokemonUI();
}

// Lấy thông tin Stage hiện tại
function getCurrentStage() {
    const currentDataset = POKEMON_DATASET[petData.species] || POKEMON_DATASET.pikachu;
    const stages = currentDataset.stages;

    if (petData.level >= 4 && petData.megaForm === 'X') {
        return stages[3];
    } else if (petData.level >= 4 && petData.megaForm === 'Y') {
        return stages[4];
    } else if (petData.level >= 3) {
        return stages[2];
    } else if (petData.level >= 2) {
        return stages[1];
    } else {
        return stages[0];
    }
}

// --- HÀNH ĐỘNG CỦA PET ---
function feedPet() {
    petData.hunger = Math.min(100, petData.hunger + 25);
    petData.happy = Math.min(100, petData.happy + 5);
    triggerPetAnimation('scale(1.2) rotate(-10deg)');
    speakRandomQuote("Yummy! Món này ngon quá Master! 🍎");
    updatePokemonUI();
}

function playWithPet() {
    if (petData.hunger < 15) {
        speakRandomQuote("Em đói quá không chơi nổi đâu... 😿");
        return;
    }
    petData.happy = Math.min(100, petData.happy + 30);
    petData.hunger = Math.max(0, petData.hunger - 15);
    triggerPetAnimation('translateY(-20px) scale(1.1)');
    speakRandomQuote("Vui quá đi thôi! ✨");
    updatePokemonUI();
}

function trainPet() {
    if (petData.hunger < 20) {
        speakRandomQuote("Cho em ăn đã rồi mới học code được!");
        return;
    }
    
    petData.xp += 35;
    petData.hunger = Math.max(0, petData.hunger - 20);
    petData.happy = Math.max(0, petData.happy - 10);
    
    triggerPetAnimation('scale(1.15) rotate(10deg)');
    checkEvolution();
    updatePokemonUI();
}

function checkEvolution() {
    if (petData.xp >= petData.maxXp) {
        petData.level += 1;
        petData.xp = petData.xp - petData.maxXp;
        petData.maxXp = Math.floor(petData.maxXp * 1.2);

        const imgEl = document.getElementById('pokemonImg');
        if (imgEl) imgEl.classList.add('evolving');
        
        speakRandomQuote("⚡ BÁO ĐỘNG! PET ĐANG TĂNG CẤP / TIẾN HÓA!!! ⚡");

        setTimeout(() => {
            if (imgEl) imgEl.classList.remove('evolving');
            updatePokemonUI();
        }, 1200);
    } else {
        speakRandomQuote("Đã nhận +35 XP Lập Trình! 🚀");
    }
}

function chooseMega(form) {
    petData.megaForm = form;
    
    const imgEl = document.getElementById('pokemonImg');
    if (imgEl) imgEl.classList.add('evolving');

    const stage = getCurrentStage();
    speakRandomQuote(`✨ Tiến hóa thành ${stage.name}!`);
    
    setTimeout(() => {
        if (imgEl) imgEl.classList.remove('evolving');
        updatePokemonUI();
    }, 1000);
}

// --- TIỆN ÍCH ---
function triggerPetAnimation(transformValue) {
    const img = document.getElementById('pokemonImg');
    if (img) {
        img.style.transform = transformValue;
        setTimeout(() => { img.style.transform = 'scale(1) rotate(0deg)'; }, 250);
    }
}

function speakRandomQuote(customText = null) {
    const bubble = document.getElementById('petSpeech');
    if (!bubble) return;
    
    let currentStage = getCurrentStage();
    const text = customText || currentStage.quotes[Math.floor(Math.random() * currentStage.quotes.length)];
    
    bubble.style.opacity = '0';
    setTimeout(() => {
        bubble.textContent = text;
        bubble.style.opacity = '1';
    }, 150);
}

// Cập nhật giao diện UI
function updatePokemonUI() {
    if (!petData.species || !POKEMON_DATASET[petData.species]) {
        petData.species = 'pikachu';
    }

    const currentDataset = POKEMON_DATASET[petData.species];
    const currentStage = getCurrentStage();

    // 1. Chỉ số Bar & Values
    const hungerBar = document.getElementById("hungerBar");
    const happyBar = document.getElementById("happyBar");
    const xpBar = document.getElementById("xpBar");

    if (hungerBar) hungerBar.style.width = petData.hunger + "%";
    if (happyBar) happyBar.style.width = petData.happy + "%";
    if (xpBar) xpBar.style.width = Math.min(100, Math.floor((petData.xp / petData.maxXp) * 100)) + "%";

    const hungerVal = document.getElementById("hungerVal");
    const happyVal = document.getElementById("happyVal");
    const xpVal = document.getElementById("xpVal");

    if (hungerVal) hungerVal.innerText = petData.hunger + "%";
    if (happyVal) happyVal.innerText = petData.happy + "%";
    if (xpVal) xpVal.innerText = `${petData.xp}/${petData.maxXp} XP`;

    // 2. Hình ảnh, Tên và Cấp độ
    const imgEl = document.getElementById('pokemonImg');
    const nameEl = document.getElementById('petName');
    const badgeEl = document.getElementById('petLevelBadge');

    if (imgEl && !imgEl.classList.contains('evolving')) {
        imgEl.src = currentStage.img;
    }
    if (nameEl) nameEl.innerText = currentStage.name;
    if (badgeEl) badgeEl.innerText = `Lv.${petData.level} - ${currentStage.name}`;

    // 3. Khung chọn Tiến Hóa Mega (Kiểm tra đúng Level >= 4)
    const megaChoiceBox = document.getElementById("megaChoiceBox");
    const btnMegaX = document.getElementById("btnMegaX");
    const btnMegaY = document.getElementById("btnMegaY");

    // Đổi tên nút Mega theo loài đang chọn (Ví dụ: Mega Charizard X / Mega Raichu X)
    if (btnMegaX && currentDataset.stages[3]) {
        btnMegaX.innerText = `⚡ ${currentDataset.stages[3].name}`;
    }
    if (btnMegaY && currentDataset.stages[4]) {
        btnMegaY.innerText = `🧠 ${currentDataset.stages[4].name}`;
    }

    // Hiển thị khung chọn Mega khi Level >= 4 VÀ chưa chọn dạng Mega
    if (megaChoiceBox) {
        if (petData.level >= 4 && !petData.megaForm) {
            megaChoiceBox.style.display = "block";
        } else {
            megaChoiceBox.style.display = "none";
        }
    }

    // 4. Lưu dữ liệu
    localStorage.setItem('myPet', JSON.stringify(petData));
}

function openPetModal() {
    const modal = document.getElementById('petModal');
    if (modal) {
        modal.classList.add('open');
        updatePokemonUI();
    }
}

function closePetModal() {
    const modal = document.getElementById('petModal');
    if (modal) modal.classList.remove('open');
}

document.addEventListener("DOMContentLoaded", () => {
    updatePokemonUI();
});
// Bộ câu hỏi đố vui Lập Trình
const CODE_QUESTIONS = [
    {
        q: "Lệnh nào dùng để in ra màn hình trong JavaScript?",
        options: ["console.log()", "print()", "echo()", "System.out.println()"],
        answer: 0
    },
    {
        q: "Ký hiệu nào dùng để khai báo biến không thể gán lại trong JS?",
        options: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        q: "Trong HTML, thẻ nào dùng để tạo liên kết (link)?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        q: "CSS viết tắt của từ gì?",
        options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheet", "Color Style Sheets"],
        answer: 0
    },
    {
        q: "Trong Python, làm sao để khai báo một hàm?",
        options: ["function myFunc()", "def myFunc():", "void myFunc()", "create myFunc()"],
        answer: 1
    }
];

// Hàm bấm nút Luyện Code -> Mở Mini Game Quiz
function trainPet() {
    if (petData.hunger < 20) {
        speakRandomQuote("Em đói quá, không đủ sức suy nghĩ làm bài đâu! 🍎");
        return;
    }
    openQuizModal();
}

// Mở Modal Quiz và chọn ngẫu nhiên 1 câu hỏi
function openQuizModal() {
    const quizModal = document.getElementById("quizModal");
    const questionEl = document.getElementById("quizQuestion");
    const optionsEl = document.getElementById("quizOptions");

    // Chọn ngẫu nhiên 1 câu hỏi
    const randomQ = CODE_QUESTIONS[Math.floor(Math.random() * CODE_QUESTIONS.length)];
    
    questionEl.innerText = randomQ.q;
    optionsEl.innerHTML = "";

    randomQ.options.forEach((optText, index) => {
        const btn = document.createElement("button");
        btn.className = "btn-quiz-opt";
        btn.innerText = optText;
        btn.onclick = () => handleAnswer(index === randomQ.answer);
        optionsEl.appendChild(btn);
    });

    quizModal.style.display = "flex";
}

// Xử lý khi người dùng chọn đáp án
function handleAnswer(isCorrect) {
    closeQuiz();

    if (isCorrect) {
        petData.xp += 50;
        petData.happy = Math.min(100, petData.happy + 15);
        petData.hunger = Math.max(0, petData.hunger - 15);
        
        triggerPetAnimation('scale(1.2) rotate(10deg)');
        speakRandomQuote("Chính xác! Master đỉnh quá! +50 XP 🚀");
    } else {
        petData.xp += 10;
        petData.happy = Math.max(0, petData.happy - 10);
        petData.hunger = Math.max(0, petData.hunger - 10);
        
        triggerPetAnimation('scale(0.9) rotate(-10deg)');
        speakRandomQuote("Sai mất rồi... Nhưng vẫn cộng +10 XP nỗ lực! 💡");
    }

    checkEvolution();
    updatePokemonUI();
}

function closeQuiz() {
    const quizModal = document.getElementById("quizModal");
    if (quizModal) quizModal.style.display = "none";
}
// =========================================================
// LOGIC BỘ LỌC & LÀM BÀI TẬP CODE (PRACTICE SYSTEM)
// =========================================================
let currentSelectedLevel = 'all';

function filterLevel(level, btn) {
    currentSelectedLevel = level;
    document.querySelectorAll('.p-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterPractice();
}

function filterPractice() {
    const searchVal = document.getElementById('practiceSearch').value.toLowerCase().trim();
    const topicVal = document.getElementById('topicFilter').value;
    const cards = document.querySelectorAll('.practice-item-card');

    cards.forEach(card => {
        const cardLevel = card.getAttribute('data-level');
        const cardTopic = card.getAttribute('data-topic');
        const cardTitle = card.getAttribute('data-title');

        const matchLevel = (currentSelectedLevel === 'all' || cardLevel === currentSelectedLevel);
        const matchTopic = (topicVal === 'all' || cardTopic === topicVal);
        const matchSearch = cardTitle.includes(searchVal);

        if (matchLevel && matchTopic && matchSearch) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Giả lập Code mẫu mặc định
const sampleCodeMap = {
    cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn ở đây\n    cout << "Hello World!";\n    return 0;\n}`,
    python: `# Viết code Python của bạn ở đây\nprint("Hello World!")`,
    js: `// Viết code JavaScript của bạn ở đây\nconsole.log("Hello World!");`
};

let currentPracticeXP = 50;

function openPracticeIDE(title, level, xp) {
    currentPracticeXP = xp;
    document.getElementById('ideTitle').innerText = title;
    document.getElementById('ideXpBadge').innerText = `+${xp} XP`;
    document.getElementById('ideCodeInput').value = sampleCodeMap['cpp'];
    document.getElementById('ideConsoleOutput').innerHTML = `<p class="text-muted">> Sẵn sàng chạy thử code...</p>`;
    
    document.getElementById('practiceModal').classList.add('open');
}

function closePracticeModal() {
    document.getElementById('practiceModal').classList.remove('open');
}

function resetIDECode() {
    const lang = document.getElementById('ideLang').value;
    document.getElementById('ideCodeInput').value = sampleCodeMap[lang] || '';
}

// Bắt sự kiện đổi ngôn ngữ lập trình
document.getElementById('ideLang')?.addEventListener('change', function() {
    resetIDECode();
});

function runPracticeCode() {
    const consoleBox = document.getElementById('ideConsoleOutput');
    consoleBox.innerHTML = `<p class="text-muted">> Đang biên dịch và chạy thử...</p>`;
    
    setTimeout(() => {
        consoleBox.innerHTML = `<p class="console-success">> [SUCCESS] Biên dịch thành công!</p>
        <p style="color: #cbd5e1;">Output: Hello World!</p>`;
    }, 800);
}

// =========================================================
// # TÍNH NĂNG 2 & 4: Nộp bài, chống cộng XP nhiều lần & Lưu lịch sử
// =========================================================
function submitPracticeCode() {
    const consoleBox = document.getElementById('ideConsoleOutput');
    const currentTitle = document.getElementById('ideTitle').innerText;
    
    // Kiểm tra xem bài này đã được giải trước đó chưa
    let solvedProblems = JSON.parse(localStorage.getItem("solvedProblems")) || [];
    const isAlreadySolved = solvedProblems.includes(currentTitle);

    consoleBox.innerHTML = `<p class="text-muted">> Đang chấm bài qua các Testcase...</p>`;
    
    setTimeout(() => {
        consoleBox.innerHTML = `
            <p class="console-success">> [ACCEPTED] 5/5 Testcases Passed! 🎉</p>
            <p class="console-success">> ${isAlreadySolved ? "Bạn đã giải bài này trước đó (Không cộng lại XP)." : `Bạn nhận được +${currentPracticeXP} XP!`}</p>
        `;

        // Lấy tên user hiện tại để lưu dữ liệu riêng biệt
        const savedUser = localStorage.getItem("userLoggedIn") || "Học viên";
        let xpKey = `userXP_${savedUser}`;

        if (!isAlreadySolved) {
            // 1. Lưu danh sách bài đã giải vào LocalStorage
            solvedProblems.push(currentTitle);
            localStorage.setItem("solvedProblems", JSON.stringify(solvedProblems));

            // 2. Cộng XP người dùng (cập nhật theo key riêng của user và key chung)
            let totalXP = parseInt(localStorage.getItem(xpKey) || localStorage.getItem("userXP") || "450");
            totalXP += currentPracticeXP;
            localStorage.setItem(xpKey, totalXP);
            localStorage.setItem("userXP", totalXP);

            // 3. Cập nhật giao diện bài tập
            updatePracticeListUI();

            // 4. Thông báo Toast thành công
            showToast(`Chúc mừng! Bạn nhận thêm +${currentPracticeXP} XP!`, "success");
        } else {
            showToast("Bài tập này bạn đã hoàn thành từ trước rồi!", "info");
        }

        // 5. Thêm lịch sử nộp bài (Giai đoạn 2)
        let submissionHistory = JSON.parse(localStorage.getItem("submissionHistory")) || [];
        submissionHistory.unshift({
            title: currentTitle,
            time: new Date().toLocaleTimeString() + " - " + new Date().toLocaleDateString(),
            status: isAlreadySolved ? "Accepted (Đã giải trước đó)" : `Accepted (+${currentPracticeXP} XP)`
        });
        
        // Giữ tối đa 10 lịch sử nộp bài gần nhất
        if (submissionHistory.length > 10) {
            submissionHistory.pop();
        }
        localStorage.setItem("submissionHistory", JSON.stringify(submissionHistory));

    }, 1200);
}

// # TÍNH NĂNG 2: Hàm cập nhật giao diện tích xanh cho bài đã giải
function updatePracticeListUI() {
    const solvedProblems = JSON.parse(localStorage.getItem("solvedProblems")) || [];
    const cards = document.querySelectorAll('.practice-item-card');

    cards.forEach(card => {
        const titleEl = card.querySelector('.p-title');
        const statusEl = card.querySelector('.p-status');
        if (titleEl && statusEl) {
            const title = titleEl.innerText.trim();
            if (solvedProblems.includes(title)) {
                statusEl.className = "p-status completed";
                statusEl.setAttribute("title", "Đã hoàn thành");
                statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
            }
        }
    });
}

// Tự động load lại trạng thái bài tập khi tải trang
document.addEventListener("DOMContentLoaded", () => {
    updatePracticeListUI();
});
// # TÍNH NĂNG 4: Logic Điểm danh Daily Check-in
function doDailyCheckin() {
    const today = new Date().toDateString();
    const lastCheckin = localStorage.getItem("lastCheckinDate");

    if (lastCheckin === today) {
        showToast("Hôm nay bạn đã điểm danh rồi! Hãy quay lại vào ngày mai nhé.", "warning");
        return;
    }

    // Cập nhật streak
    let streak = parseInt(localStorage.getItem("userStreak") || "5");
    streak += 1;
    localStorage.setItem("userStreak", streak);
    localStorage.setItem("lastCheckinDate", today);

    // Cộng điểm XP
    let xp = parseInt(localStorage.getItem("userXP") || "450");
    xp += 30;
    localStorage.setItem("userXP", xp);

    // Cập nhật giao diện
    document.getElementById("streakDaysCount").innerText = `${streak} Ngày`;
    document.getElementById("dashUserXP").innerText = `${xp} XP`;
    
    const btn = document.getElementById("btnDailyCheckin");
    btn.disabled = true;
    btn.style.opacity = "0.6";
    btn.innerText = "Đã Điểm Danh";

    showToast("Điểm danh thành công! Bạn nhận +30 XP!", "success");
}
// =========================================================
// # TÍNH NĂNG 5: LOGIC ĐẤU TRƯỜNG QUIZ 1V1
// =========================================================
let playerBattleScore = 0;
let botBattleScore = 0;
let currentBattleQ = 0;

function openQuizBattle() {
    document.getElementById('quizBattleModal').classList.add('open');
    playerBattleScore = 0;
    botBattleScore = 0;
    currentBattleQ = 0;
    document.getElementById('playerQuizScore').innerText = '0';
    document.getElementById('botQuizScore').innerText = '0';
    loadBattleQuestion();
}

function closeQuizBattle() {
    document.getElementById('quizBattleModal').classList.remove('open');
}

function loadBattleQuestion() {
    if (currentBattleQ >= CODE_QUESTIONS.length) {
        let msg = playerBattleScore > botBattleScore 
            ? "Bạn đã CHẮN THẮNG Bot! +50 XP!" 
            : "Bot đã thắng trận này. Hãy thử lại nhé!";
        
        if (playerBattleScore > botBattleScore) {
            let xp = parseInt(localStorage.getItem("userXP") || "450") + 50;
            localStorage.setItem("userXP", xp);
        }

        showToast(msg, playerBattleScore > botBattleScore ? "success" : "error");
        closeQuizBattle();
        return;
    }

    const q = CODE_QUESTIONS[currentBattleQ];
    document.getElementById('battleQuestionText').innerText = `Câu ${currentBattleQ + 1}: ${q.q}`;
    const optsBox = document.getElementById('battleOptionsGroup');
    optsBox.innerHTML = '';

    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline btn-sm';
        btn.style.justify = 'flex-start';
        btn.innerText = opt;
        btn.onclick = () => submitBattleAns(idx === q.answer);
        optsBox.appendChild(btn);
    });
}

function submitBattleAns(isCorrect) {
    if (isCorrect) playerBattleScore += 10;
    
    // Bot ngẫu nhiên đúng 60%
    if (Math.random() < 0.6) botBattleScore += 10;

    document.getElementById('playerQuizScore').innerText = playerBattleScore;
    document.getElementById('botQuizScore').innerText = botBattleScore;

    currentBattleQ++;
    loadBattleQuestion();
}

function completeCurrentLesson() {
    const savedUser = localStorage.getItem("userLoggedIn");
    if (!savedUser) {
        alert("Vui lòng đăng nhập để lưu tiến độ!");
        return;
    }
    let xpKey = `userXP_${savedUser}`;
    let currentXP = parseInt(localStorage.getItem(xpKey) || localStorage.getItem("userXP") || "450");
    currentXP += 30;
    
    localStorage.setItem(xpKey, currentXP);
    localStorage.setItem("userXP", currentXP);
    
    showToast("Tuyệt vời! Đã cộng +30 XP vào tài khoản của bạn.", "success");
}