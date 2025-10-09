document.addEventListener("DOMContentLoaded", function() {
    // Animate progress bar on Homepage
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        const goalPercentage = 75; // Set the goal percentage to animate to
        setTimeout(() => {
            progressBar.style.width = goalPercentage + '%';
        }, 500);
    }

    // Set current year for the footer
    const yearSpans = document.querySelectorAll('span[id^="current-year"]');
    yearSpans.forEach(span => {
        span.textContent = new Date().getFullYear();
    });

    // Basic Form Validation for Donate and Contact Pages
    const forms = document.querySelectorAll('.needs-validation');
    Array.prototype.slice.call(forms)
        .forEach(function(form) {
            form.addEventListener('submit', function(event) {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            }, false);
        });

    // Handle Custom Amount on Donate Page
    const customAmountInput = document.getElementById('customAmount');
    const predefinedAmounts = document.querySelectorAll('input[name="amount"]');

    if (customAmountInput && predefinedAmounts) {
        customAmountInput.addEventListener('input', function() {
            predefinedAmounts.forEach(radio => radio.checked = false);
        });

        predefinedAmounts.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.checked) {
                    customAmountInput.value = '';
                }
            });
        });
    }
});