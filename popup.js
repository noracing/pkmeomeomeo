/*==============================
POPUP BANNER & BOOKING FORM MANAGEMENT (KHÔNG BỊ GIẬT TRANG)
==============================*/

document.addEventListener("DOMContentLoaded", () => {
    const popupOverlay = document.getElementById("popupOverlay");
    const closePopupBtn = document.getElementById("closePopup");
    const openPopupButtons = document.querySelectorAll(".open-popup");

    // Hàm mở popup
    const openPopup = () => {
        if (popupOverlay) {
            popupOverlay.style.display = "flex";
            // KHÔNG dùng document.body.style.overflow = "hidden" nữa để tránh mất thanh cuộn gây giật menu
        }
    };

    // Hàm đóng popup
    const closePopup = () => {
        if (popupOverlay) {
            popupOverlay.style.display = "none";
        }
    };

    // Gắn sự kiện cho tất cả các nút có class .open-popup
    openPopupButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            // Chặn tuyệt đối hành vi cuộn hoặc nhảy anchor của thẻ <a>
            e.preventDefault(); 
            e.stopPropagation();
            openPopup();
        });
    });

    // Gắn sự kiện đóng popup khi bấm vào nút X
    if (closePopupBtn) {
        closePopupBtn.addEventListener("click", (e) => {
            e.preventDefault();
            closePopup();
        });
    }

    // Đóng popup khi bấm vào vùng trống bên ngoài hộp Form
    if (popupOverlay) {
        popupOverlay.addEventListener("click", (e) => {
            if (e.target === popupOverlay) {
                closePopup();
            }
        });
    }

    // Cho phép đóng nhanh bằng cách bấm phím ESC
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && popupOverlay && popupOverlay.style.display === "flex") {
            closePopup();
        }
    });
});
/*======================================
XỬ LÝ HIỆU ỨNG CUỘN TRANG CHO NAVBAR
======================================*/
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".header");

    const handleScroll = () => {
        // Nếu cuộn xuống quá 50px thì thêm class 'scrolled', ngược lại thì xóa đi
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };

    // Chạy kiểm tra ngay khi vừa tải trang (đề phòng người dùng reload ở giữa trang)
    handleScroll();

    // Lắng nghe sự kiện cuộn chuột của người dùng
    window.addEventListener("scroll", handleScroll);
});
/*======================================
POPUP GIỚI THIỆU BÁC SĨ
======================================*/

document.addEventListener("DOMContentLoaded", () => {

    // Mở popup
    document.querySelectorAll(".doctor-image").forEach(img => {

        img.style.cursor = "pointer";

        img.addEventListener("click", function () {

            const id = this.dataset.popup;

            const popup = document.getElementById(id);

            if (popup) {

                popup.style.display = "flex";

            }

        });

    });

    // Đóng popup
    document.querySelectorAll(".doctor-close").forEach(btn => {

        btn.addEventListener("click", function () {

            this.closest(".doctor-popup").style.display = "none";

        });

    });

    // Click nền để đóng
    document.querySelectorAll(".doctor-popup").forEach(pop => {

        pop.addEventListener("click", function (e) {

            if (e.target === this) {

                this.style.display = "none";

            }

        });

    });

    // ESC để đóng
    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {

            document.querySelectorAll(".doctor-popup").forEach(pop => {

                pop.style.display = "none";

            });

        }

    });

});