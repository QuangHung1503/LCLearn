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
            // Remove active status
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
            const speed = 200; // time factor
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

    // Trigger animation when scroll to hero section
    window.addEventListener("scroll", () => {
        if (!animated && window.scrollY < 300) {
            animateCounters();
            animated = true;
        }
    });
    // Initial call
    animateCounters();

    // 4. Modal Authentication
    const authModal = document.getElementById("authModal");
    const btnLogin = document.getElementById("btnLogin");
    const btnRegister = document.getElementById("btnRegister");
    const modalClose = document.getElementById("modalClose");
    const modalOverlay = document.querySelector(".modal-overlay");
    const modalTitle = document.getElementById("modalTitle");

    const openModal = (title) => {
        modalTitle.innerText = title;
        authModal.classList.add("open");
    };

    const closeModal = () => {
        authModal.classList.remove("open");
    };

    if (btnLogin) btnLogin.addEventListener("click", () => openModal("Đăng Nhập"));
    if (btnRegister) btnRegister.addEventListener("click", () => openModal("Đăng Ký Tài Khoản"));
    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalOverlay) modalOverlay.addEventListener("click", closeModal);
});




//Chatbot
document.addEventListener("DOMContentLoaded", () => {
    const chatToggleBtn = document.getElementById("chatToggleBtn");
    const chatCloseBtn = document.getElementById("chatCloseBtn");
    const chatBox = document.getElementById("chatBox");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    // 1. Đóng/Mở Chatbox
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

    // 2. Xử lý gửi tin nhắn & Bot trả lời
    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const userMsg = chatInput.value.trim();
            if (!userMsg) return;

            // Hiển thị tin nhắn người dùng
            appendMessage(userMsg, "user");
            chatInput.value = "";

            // Giả lập bot phản hồi sau 0.6 giây
            setTimeout(() => {
                const botReply = getBotResponse(userMsg);
                appendMessage(botReply, "bot");
            }, 600);
        });
    }

    // Hàm chèn tin nhắn vào giao diện
    function appendMessage(text, sender) {
        const msgDiv = document.createElement("div");
        msgDiv.classList.add("message", sender);
        msgDiv.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight; // Cuộn xuống cuối
    }

    // Bộ quy tắc câu trả lời tự động (Bộ từ khóa đơn giản)
    function getBotResponse(input) {
        const text = input.toLowerCase();

        if (text.includes("chào") || text.includes("hi") || text.includes("hello")) {
            return "Chào bạn! Chúc bạn một ngày học tập hiệu quả!";
        } else if (text.includes("khóa học") || text.includes("khoa hoc")) {
            return "LCLearn cung cấp các khóa học C++, JavaScript, Python và DSA từ cơ bản đến nâng cao. Bạn quan tâm ngôn ngữ nào?";
        } else if (text.includes("c++")) {
            return "Khóa C++ gồm 12 bài học chi tiết có kèm video và giáo trình thực hành. Bạn có thể xem tại mục Khóa Học!";
        } else if (text.includes("đăng ký") || text.includes("tai khoản") || text.includes("đăng nhập")) {
            return "Bạn bấm vào nút 'Đăng nhập' hoặc 'Đăng ký' ở trên góc phải thanh Menu nhé!";
        } else if (text.includes("giá") || text.includes("học phí") || text.includes("tiền")) {
            return "Tất cả bài học cơ bản trên LCLearn hiện tại đều hoàn toàn Miễn Phí!";
        } else {
            return "Cảm ơn câu hỏi của bạn. Ban quản trị sẽ sớm hồi đáp chi tiết hơn qua email hoặc bạn có thể đặt câu hỏi trên mục Cộng Đồng!";
        }
    }
});