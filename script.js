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
    const courseDetailLinks = document.querySelectorAll('.course-card .btn-link');

    courseDetailLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const savedUser = localStorage.getItem("userLoggedIn");

            // Nếu CHƯA ĐĂNG NHẬP
            if (!savedUser) {
                e.preventDefault(); // Ngăn trình duyệt chuyển trang course-detail.html

                alert("Bạn cần Đăng nhập / Đăng ký tài khoản để xem nội dung khóa học này!");
                
                // Tự động bật Modal Đăng nhập lên
                if (typeof openModal === "function") {
                    openModal('login');
                } else {
                    const authModal = document.getElementById("authModal");
                    if (authModal) authModal.classList.add("open");
                }
            }
        });
    });
    // 4. Modal Authentication & Auth Logic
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

    // Hàm chuyển Tab trong Modal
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

    const openModal = (type) => {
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

    // Xử lý khi Đăng Nhập
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("loginEmail");
            const email = emailInput ? emailInput.value : "user";
            const username = email.split('@')[0];
            
            localStorage.setItem("userLoggedIn", username);
            checkUserLogin();
            closeModal();
            alert("Đăng nhập thành công! Chào mừng " + username);
        });
    }

    // Xử lý khi Đăng Ký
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

    // Kiểm tra trạng thái Đăng nhập
    function checkUserLogin() {
        const savedUser = localStorage.getItem("userLoggedIn");
        if (savedUser && navActions) {
            navActions.innerHTML = `
                <div class="user-profile-nav">
                    <div class="user-avatar">${savedUser.charAt(0).toUpperCase()}</div>
                    <span>${savedUser}</span>
                </div>
                <button class="btn btn-outline btn-sm" id="btnLogout"><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</button>
            `;

            const btnLogout = document.getElementById("btnLogout");
            if (btnLogout) {
                btnLogout.addEventListener("click", () => {
                    localStorage.removeItem("userLoggedIn");
                    location.reload();
                });
            }
        }
    }

    checkUserLogin();

    // 5. Chatbot Widget Logic
    const chatToggleBtn = document.getElementById("chatToggleBtn");
    const chatCloseBtn = document.getElementById("chatCloseBtn");
    const chatBox = document.getElementById("chatBox");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    if (chatToggleBtn && chatBox) {
        chatToggleBtn.addEventListener("click", () => {
            chatBox.classList.toggle("open");
        });
    }

    if (chatCloseBtn && chatBox) {
        chatCloseBtn.addEventListener("click", () => {
            chatBox.classList.remove("open");
        });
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
        } else if (text.includes("c++")) {
            return "Khóa C++ gồm nhiều bài học chi tiết có kèm video và giáo trình thực hành. Bạn có thể xem tại mục Khóa Học!";
        } else if (text.includes("đăng ký") || text.includes("tai khoản") || text.includes("đăng nhập")) {
            return "Bạn bấm vào nút 'Đăng nhập' hoặc 'Đăng ký' ở góc phải phía trên thanh Menu nhé!";
        } else if (text.includes("giá") || text.includes("học phí") || text.includes("tiền")) {
            return "Tất cả bài học cơ bản trên LCLearn hiện tại đều hoàn toàn Miễn Phí!";
        } else {
            return "Cảm ơn câu hỏi của bạn. Ban quản trị sẽ sớm hồi đáp chi tiết hơn qua email!";
        }
    }
});