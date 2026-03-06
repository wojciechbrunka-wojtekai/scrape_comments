// ============================================
// REPORT FORM LOGIC
// Handles form submission and validation
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('report-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn__text');
    const btnLoader = submitBtn.querySelector('.btn__loader');
    const successState = document.getElementById('success-state');

    // Add focus animations to inputs
    document.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(input => {
        input.addEventListener('focus', () => {
            input.closest('.form-group').classList.add('focused');
        });
        input.addEventListener('blur', () => {
            input.closest('.form-group').classList.remove('focused');
        });
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate
        if (!validateForm()) return;

        // Collect data
        const formData = collectFormData();
        console.log('📋 Form data collected:', formData);

        // Show loading state
        submitBtn.classList.add('loading');
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-flex';

        // Simulate processing (will be replaced with actual API call)
        await simulateSubmission(formData);

        // Show success
        form.style.display = 'none';
        successState.style.display = 'block';
    });

    function validateForm() {
        const platforma = document.getElementById('platforma').value;
        const linki = document.getElementById('linki').value.trim();
        const email = document.getElementById('email').value.trim();

        if (!platforma) {
            highlightError('platforma', 'Wybierz platformę');
            return false;
        }
        if (!linki) {
            highlightError('linki', 'Podaj co najmniej jeden link');
            return false;
        }
        if (!email || !email.includes('@')) {
            highlightError('email', 'Podaj prawidłowy adres e-mail');
            return false;
        }
        return true;
    }

    function highlightError(fieldId, message) {
        const field = document.getElementById(fieldId);
        field.style.borderColor = '#FF4757';
        field.style.boxShadow = '0 0 0 3px rgba(255, 71, 87, 0.1)';
        field.focus();

        // Reset on input
        field.addEventListener('input', () => {
            field.style.borderColor = '';
            field.style.boxShadow = '';
        }, { once: true });
    }

    function collectFormData() {
        const linki = document.getElementById('linki').value.trim().split('\n').filter(l => l.trim());
        const opisy = document.getElementById('opisy').value.trim().split('\n').filter(l => l.trim());
        const konteksty = document.getElementById('konteksty').value.trim().split('\n').filter(l => l.trim());

        return {
            platforma: document.getElementById('platforma').value,
            linki: linki,
            opisy: opisy,
            konteksty: konteksty,
            kampania: document.getElementById('kampania').value.trim(),
            email: document.getElementById('email').value.trim(),
            output_type: document.querySelector('input[name="output_type"]:checked').value,
            timestamp: new Date().toISOString()
        };
    }

    async function simulateSubmission(data) {
        // TODO: Replace with actual workflow trigger
        // This is where the n8n webhook or Supabase Edge Function call will go
        // For example:
        // await fetch('https://your-n8n-webhook.com/webhook/analiza', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(data)
        // });

        return new Promise(resolve => setTimeout(resolve, 2000));
    }
});
