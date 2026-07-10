const topbar = document.querySelector('.topbar');
const orderForm = document.getElementById('orderForm');
const faqItems = document.querySelectorAll('.faq-item');
const reviewCards = document.querySelectorAll('.review-card');
const reviewButtons = document.querySelectorAll('.nav-arrow');

window.addEventListener('scroll', () => {
  topbar.classList.toggle('scrolled', window.scrollY > 20);
});

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  button?.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    faqItems.forEach((faqItem) => faqItem.classList.remove('active'));
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

let currentReview = 0;
const showReview = (index) => {
  reviewCards.forEach((card, cardIndex) => {
    card.classList.toggle('active', cardIndex === index);
  });
};

reviewButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const direction = button.dataset.direction === 'next' ? 1 : -1;
    currentReview = (currentReview + direction + reviewCards.length) % reviewCards.length;
    showReview(currentReview);
  });
});

setInterval(() => {
  currentReview = (currentReview + 1) % reviewCards.length;
  showReview(currentReview);
}, 5000);

showReview(currentReview);


/* ===========================
        GALLERY
=========================== */

const galleryModal = document.getElementById("galleryModal");
const openGallery = document.getElementById("openGallery");
const closeGallery = document.getElementById("closeGallery");

const mainGalleryImage = document.getElementById("mainGalleryImage");
const modalImage = document.getElementById("modalImage");

const thumbs = document.querySelectorAll(".thumb");

const prevBtn = document.getElementById("prevImage");
const nextBtn = document.getElementById("nextImage");

const imageTitle = document.getElementById("imageTitle");
const currentImage = document.getElementById("currentImage");
const totalImages = document.getElementById("totalImages");

let currentIndex = 0;

const images = [...thumbs];

if (totalImages) {
    totalImages.textContent = images.length;
}

function updateGallery(index) {

    currentIndex = index;

    modalImage.src = images[index].src;

    mainGalleryImage.src = images[index].src;

    imageTitle.textContent = images[index].dataset.title;

    currentImage.textContent = index + 1;

    thumbs.forEach(img => img.classList.remove("active"));

    images[index].classList.add("active");
}

function openModal(index = currentIndex) {

    galleryModal.classList.add("active");

    document.body.style.overflow = "hidden";

    updateGallery(index);
}

function closeGalleryModal() {

    galleryModal.classList.remove("active");

    document.body.style.overflow = "";
}

openGallery?.addEventListener("click", () => {

    openModal(currentIndex);

});

mainGalleryImage?.addEventListener("click", () => {

    openModal(currentIndex);

});

closeGallery?.addEventListener("click", closeGalleryModal);

galleryModal?.addEventListener("click", (e) => {

    if (e.target === galleryModal) {

         closeGalleryModal();

    }

});

thumbs.forEach((img, index) => {

    img.addEventListener("click", () => {

        updateGallery(index);

    });

});

nextBtn?.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {

        currentIndex = 0;

    }

    updateGallery(currentIndex);

});

prevBtn?.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }

    updateGallery(currentIndex);

});

document.addEventListener("keydown", (e) => {

    if (!galleryModal.classList.contains("active")) return;

    if (e.key === "Escape") {

         closeGalleryModal();

    }

    if (e.key === "ArrowRight") {

        nextBtn.click();

    }

    if (e.key === "ArrowLeft") {

        prevBtn.click();

    }

});

/* أول صورة */


if(images.length){

    updateGallery(0);

}


const video = document.getElementById("productVideo");
const playBtn = document.getElementById("playVideo");

playBtn?.addEventListener("click", () => {

    video.play();

    video.setAttribute("controls","");

    playBtn.style.display = "none";

});

video?.addEventListener("ended", () => {

    playBtn.style.display = "flex";

    video.removeAttribute("controls");

});

video?.addEventListener("pause", () => {

    if(video.currentTime < video.duration){

        playBtn.style.display = "flex";

    }

});

video?.addEventListener("play", () => {

    playBtn.style.display = "none";

});
/* ===========================
        MOBILE MENU
=========================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuToggle.innerHTML = "✕";

    } else {

        menuToggle.innerHTML = "☰";

    }

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.innerHTML = "☰";

    });

});

/*============= */
/* ===========================
            INTRO
=========================== */

/* ===========================
        ORDER MODAL
=========================== */
const firstInput = document.querySelector(
'#orderForm input[name="name"]'
);

const orderModal = document.getElementById("orderModal");

const closeOrder = document.getElementById("closeOrder");



/* جميع الأزرار اللي خاصها تفتح الفورم */

const orderButtons = document.querySelectorAll('a[href="#order"]');

/* فتح الفورم */

orderButtons.forEach(button => {

    button.addEventListener("click", (e) => {

        e.preventDefault();

        orderModal.classList.add("active");

        document.body.style.overflow = "hidden";

        setTimeout(() => {

    firstInput?.focus();

},300);

    });

});

/* إغلاق بزر × */

closeOrder?.addEventListener("click", () => {

    orderModal.classList.remove("active");

    document.body.style.overflow = "";

    orderModal.querySelector("form")?.reset();

});

/* إغلاق عند الضغط خارج الفورم */

orderModal?.addEventListener("click", (e) => {

    if (e.target === orderModal) {

        orderModal.classList.remove("active");

        document.body.style.overflow = "";

        orderModal.querySelector("form")?.reset();

    }

});

/* إغلاق بزر Escape */

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        orderModal.classList.remove("active");

        document.body.style.overflow = "";
        
        orderModal.querySelector("form")?.reset();

    }

});

/* ===========================
        SUCCESS TOAST
=========================== */



/* ===========================
        ORDER SUBMIT
=========================== */
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwF9nUIgZZni0D_b-mxUIbl-DhFC-49VlNzw6W1cr9yPfZ2mAFQEPQ-nrbh6SdC32B-/exec"
const successToast = document.getElementById("successToast");

orderForm?.addEventListener("submit", async (e) => {

    e.preventDefault();

    const formData = new FormData(orderForm);

    const data = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        city: formData.get("city"),
        address: formData.get("address"),
        quantity: formData.get("quantity"),
        color: formData.get("color"),
        notes: formData.get("notes")
    };

    const requiredFields = [
        "name",
        "phone",
        "city",
        "address",
        "quantity",
        "color"
    ];

    let valid = true;

    requiredFields.forEach(field => {

        if (!String(data[field] || "").trim()) {

            valid = false;

        }

    });

    if (!valid) {

        alert("يرجى تعبئة جميع الحقول المطلوبة.");

        return;

    }

    try {

       const response = await fetch(SCRIPT_URL, {

    method: "POST",

    body: new URLSearchParams(data)

});

        if (!response.ok) {

            throw new Error();

        }

        orderModal.classList.remove("active");

        document.body.style.overflow = "";

        successToast.classList.add("active");

        orderForm.reset();

        setTimeout(() => {

            successToast.classList.remove("active");

        }, 3000);

    } catch (error) {

        alert("وقع خطأ أثناء إرسال الطلب، حاول مرة أخرى.");

    }

});

