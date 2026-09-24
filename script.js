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