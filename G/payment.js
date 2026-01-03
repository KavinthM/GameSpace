//Payment Modal Logic 

const modal = document.getElementById('payment-modal');
const closeModal = document.querySelector('.close-modal');
const form = document.getElementById('payment-form');

//Global function called by GAMESPACE.js
window.initiatePayment = (game) => {
    const titleEl = document.getElementById('modal-game-title');
    const priceEl = document.getElementById('modal-game-price');
    const imgEl = document.getElementById('modal-game-img'); // New Image Element

    if (titleEl && priceEl) {
        titleEl.textContent = game.title;
        priceEl.textContent = `$${game.price}`;

        // Dynamic Image Injection
        if (imgEl && game.image) {
            imgEl.src = game.image;
        }

        //Open Modal
        modal.classList.remove('hidden');
        //Small delay to allow display:flex to apply before opacity transition
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
};

const closePaymentModal = () => {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.classList.add('hidden');
        form.reset();
    }, 300); //Wait for transition
};

if (closeModal) {
    closeModal.addEventListener('click', closePaymentModal);
}

//Close on outside click
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closePaymentModal();
    }
});

// Mock Form Submission
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.pay-btn');
        const originalText = btn.textContent;

        btn.textContent = 'Processing...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = 'Success!';
            btn.style.background = '#00b894'; // Success Green

            setTimeout(() => {
                closePaymentModal();
                btn.textContent = originalText;
                btn.disabled = false;
                btn.style.background = ''; // Reset to gradient
                alert('Thank you for your purchase!');
            }, 1000);
        }, 2000);
    });
}
