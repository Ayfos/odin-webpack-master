import { generateId, debounce } from '@utils/helpers.js';

export function initHome(container) {
    container.innerHTML = `
        <section class="hero">
            <div class="container">
                <div class="hero-content">
                    <h1 class="hero-title">Bienvenido a tu Proyecto Odin</h1>
                    <p class="hero-subtitle">Plantilla profesional con todo lo que necesitas</p>
                    <div class="hero-buttons">
                        <button class="btn btn-lg" id="action-btn">
                            <span>¡Comenzar!</span>
                        </button>
                        <button class="btn btn-outline btn-lg" id="info-btn">
                            <span>Más información</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <section class="features">
            <div class="container">
                <h2 class="text-center mb-8">✨ Características Incluidas</h2>
                <div class="grid grid-3">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">🚀 Webpack 5</h3>
                        </div>
                        <p>Configuración profesional con hot reload, code splitting y optimizaciones avanzadas.</p>
                    </div>
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">🎨 CSS Moderno</h3>
                        </div>
                        <p>Variables CSS, Grid, Flexbox, diseño responsive y utilidades reutilizables.</p>
                    </div>
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">📱 SPA Router</h3>
                        </div>
                        <p>Navegación de una sola página con gestión de estado y historial.</p>
                    </div>
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">🛠️ Utilidades</h3>
                        </div>
                        <p>Helpers para dates, storage, validación, y funciones comunes de JavaScript.</p>
                    </div>
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">📦 Assets</h3>
                        </div>
                        <p>Manejo automático de imágenes, fuentes y archivos estáticos.</p>
                    </div>
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">⚡ SEO</h3>
                        </div>
                        <p>Meta tags optimizados, Open Graph y estructura semántica.</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="demo-section">
            <div class="container-sm">
                <div class="card">
                    <h2 class="text-center mb-4">🧪 Demo Interactivo</h2>
                    <div class="form-group">
                        <label for="demo-input" class="form-label">Prueba el debounce (escribe rápido):</label>
                        <input type="text" id="demo-input" class="form-input" placeholder="Escribe aquí...">
                        <div id="demo-output" class="mt-2 text-secondary"></div>
                    </div>
                    <div class="form-group">
                        <button class="btn btn-secondary" id="generate-id-btn">
                            Generar ID Único
                        </button>
                        <div id="id-output" class="mt-2 text-secondary"></div>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Demo de debounce
    const demoInput = document.getElementById('demo-input');
    const demoOutput = document.getElementById('demo-output');
    
    const updateOutput = debounce((value) => {
        demoOutput.textContent = `Debounce activado: "${value}"`;
    }, 500);
    
    demoInput.addEventListener('input', (e) => {
        updateOutput(e.target.value);
    });

    // Demo de generación de ID
    document.getElementById('generate-id-btn').addEventListener('click', () => {
        const idOutput = document.getElementById('id-output');
        idOutput.textContent = `ID generado: ${generateId()}`;
    });

    // Botones principales
    document.getElementById('action-btn').addEventListener('click', () => {
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success mt-4';
        alertDiv.textContent = '¡Acción ejecutada correctamente!';
        document.querySelector('.demo-section .card').appendChild(alertDiv);
        
        setTimeout(() => alertDiv.remove(), 3000);
    });

    document.getElementById('info-btn').addEventListener('click', () => {
        alert('🚀 Esta plantilla incluye:\n• Webpack 5 configurado\n• Estructura SPA\n• CSS con variables\n• Utilidades reutilizables\n• SEO básico\n• Responsive design');
    });

    // Actualizar navegación activa
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector('a[href="#home"]').classList.add('active');
}