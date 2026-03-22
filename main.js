// Main JavaScript for interactive elements

document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.top = '0';
            header.style.width = '100%';
            header.style.borderRadius = '0';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.8)';
            header.style.top = '20px';
            header.style.width = '90%';
            header.style.borderRadius = '100px';
        }
    });

    // Mobile nav toggle (if needed later)
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Form handling placeholder
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Requirement submitted successfully!');
            form.reset();
        });
    });
});
