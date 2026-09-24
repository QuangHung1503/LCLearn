// KHO DỮ LIỆU CÁC KHÓA HỌC (Đã cập nhật đúng link YouTube theo nội dung)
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
            const name = nameInput ? nameInput.value : "Thành viên";
            
            localStorage.setItem("userLoggedIn", name);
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
                    <hr class="dropdown-divider">
                    <a href="javascript:void(0)" class="dropdown-item" id="btnEditProfile">
                        <i class="fa-solid fa-user-pen"></i> Chỉnh sửa hồ sơ
                    </a>
                    <a href="javascript:void(0)" class="dropdown-item" id="btnChangeAvatar">
                        <i class="fa-solid fa-image"></i> Đổi ảnh đại diện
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

            if (btnEditProfile) btnEditProfile.addEventListener("click", openProfileModal);
            if (btnChangeAvatar) btnChangeAvatar.addEventListener("click", openProfileModal);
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