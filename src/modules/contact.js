import { validateEmail, sanitizeHTML, saveToStorage } from '@utils/helpers.js';

export function initContact(container) {
    container.innerHTML = `
        <div class="container-sm">
            <div class="card">
                <div class="card-header">
                    <h1 class="card-title">📞 Contacto</h1>
                </div>
                <p>Esta es una sección de contacto de ejemplo. Modifícala según las necesidades de tu proyecto.</p>
                
                <form id="contact-form" class="contact-form mt-6">
                    <div class="grid grid-2">
                        <div class="form-group">
                            <label for="name" class="form-label">Nombre completo *</label>
                            <input type="text" id="name" name="name" class="form-input" required>
                            <div class="form-error" id="name-error"></div>
                        </div>
                        
                        <div class="form-group">
                            <label for="email" class="form-label">Email *</label>
                            <input type="email" id="email" name="email" class="form-input" required>
                            <div class="form-error" id="email-error"></div>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="subject" class="form-label">Asunto</label>
                        <input type="text" id="subject" name="subject" class="form-input">
                    </div>
                    
                    <div class="form-group">
                        <label for="message" class="form-label">Mensaje *</label>
                        <textarea id="message" name="message" rows="5" class="form-textarea" required></textarea>
                        <div class="form-error" id="message-error"></div>
                    </div>
                    
                    <div class="form-group">
                        <button type="submit" class="btn btn-lg" id="submit-btn">
                            <span>Enviar Mensaje</span>
                        </button>
                    </div>
                </form>

                <div id="form-message" class="mt-4"></div>

                <div class="mt-8">
                    <h3>📍 Información de Contacto</h3>
                    <div class="grid grid-2 mt-4">
                        <div class="card">
                            <h4>📧 Email</h4>
                            <p>tu.email@ejemplo.com</p>
                        </div>
                        <div class="card">
                            <h4>🌐 Website</h4>
                            <p>https://tu-proyecto.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Reset errors
        document.querySelectorAll('.form-error').forEach(error => error.textContent = '');
        formMessage.textContent = '';
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim(),
            timestamp: new Date().toISOString()
        };
        
        // Validation
        let isValid = true;
        
        if (!formData.name) {
            document.getElementById('name-error').textContent = 'El nombre es requerido';
            isValid = false;
        }
        
        if (!formData.email) {
            document.getElementById('email-error').textContent = 'El email es requerido';
            isValid = false;
        } else if (!validateEmail(formData.email)) {
            document.getElementById('email-error').textContent = 'El email no es válido';
            isValid = false;
        }
        
        if (!formData.message) {
            document.getElementById('message-error').textContent = 'El mensaje es requerido';
            isValid = false;
        }
        
        if (!isValid) return;
        
        // Simular envío
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Enviando...</span>';
        
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Guardar en localStorage (simulación)
        const submissions = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
        submissions.push(formData);
        saveToStorage('contact_submissions', submissions);
        
        // Mostrar mensaje de éxito
        const successMessage = document.createElement('div');
        successMessage.className = 'alert alert-success';
        successMessage.innerHTML = `
            <strong>✅ ¡Mensaje enviado!</strong><br>
            Gracias <strong>${sanitizeHTML(formData.name)}</strong>, tu mensaje ha sido enviado correctamente.
            Te responderemos a <strong>${sanitizeHTML(formData.email)}</strong> pronto.
        `;
        formMessage.appendChild(successMessage);
        
        // Reset form
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Enviar Mensaje</span>';
        
        // Limpiar mensaje después de 5 segundos
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    });

    // Actualizar navegación activa
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector('a[href="#contact"]').classList.add('active');
}