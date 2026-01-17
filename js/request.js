// Request form functionality
document.addEventListener('DOMContentLoaded', function() {
    const requestForm = document.getElementById('requestForm');
    
    if (requestForm) {
        // Phone input formatting
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                let value = this.value.replace(/\D/g, '');
                
                if (value.length > 0) {
                    value = '+7 ' + value.substring(1);
                    
                    if (value.length > 6) {
                        value = value.substring(0, 6) + ' ' + value.substring(6);
                    }
                    if (value.length > 10) {
                        value = value.substring(0, 10) + '-' + value.substring(10);
                    }
                    if (value.length > 13) {
                        value = value.substring(0, 13) + '-' + value.substring(13);
                    }
                }
                
                this.value = value.substring(0, 18);
            });
        }
        
        // Form submission
        requestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = 'var(--danger)';
                } else {
                    field.style.borderColor = '';
                }
            });
            
            // Check checkbox
            const termsCheckbox = this.querySelector('input[name="terms"]');
            if (termsCheckbox && !termsCheckbox.checked) {
                isValid = false;
                termsCheckbox.style.outline = '2px solid var(--danger)';
            } else if (termsCheckbox) {
                termsCheckbox.style.outline = '';
            }
            
            if (!isValid) {
                alert('Пожалуйста, заполните все обязательные поля (отмеченные *) и согласитесь с условиями.');
                return;
            }
            
            // Show success message (in a real app, this would send data to server)
            alert('Заявка успешно отправлена! Наши специалисты свяжутся с вами в течение 2 рабочих дней.');
            requestForm.reset();
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        // Form reset
        requestForm.addEventListener('reset', function() {
            const fields = this.querySelectorAll('input, select, textarea');
            fields.forEach(field => {
                field.style.borderColor = '';
                if (field.type === 'checkbox') {
                    field.style.outline = '';
                }
            });
        });
    }
});