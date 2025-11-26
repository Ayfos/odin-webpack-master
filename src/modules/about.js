import { formatDate } from '@utils/helpers.js';

export function initAbout(container) {
    const currentDate = formatDate(new Date());
    
    container.innerHTML = `
        <div class="container-sm">
            <div class="card">
                <div class="card-header">
                    <h1 class="card-title">📖 Acerca de esta Plantilla</h1>
                </div>
                <p><strong>Plantilla Odin Master</strong> - Una base sólida para tus proyectos de The Odin Project.</p>
                
                <div class="alert alert-info mt-4">
                    <strong>Fecha actual:</strong> ${currentDate}
                </div>

                <h2 class="mt-8 mb-4">🎯 Características Principales</h2>
                <ul style="padding-left: var(--space-6); margin-bottom: var(--space-6);">
                    <li class="mb-2"><strong>Configuración Webpack 5</strong> - Con hot reload y optimizaciones</li>
                    <li class="mb-2"><strong>Arquitectura SPA</strong> - Router básico para navegación</li>
                    <li class="mb-2"><strong>CSS Moderno</strong> - Variables, utilidades y responsive</li>
                    <li class="mb-2"><strong>JavaScript Modular</strong> - Código organizado y reutilizable</li>
                    <li class="mb-2"><strong>SEO Básico</strong> - Meta tags y estructura semántica</li>
                    <li class="mb-2"><strong>Utilidades</strong> - Funciones helpers para desarrollo</li>
                </ul>

                <h2 class="mt-8 mb-4">🚀 ¿Cómo Usar?</h2>
                <div class="grid grid-2">
                    <div class="card">
                        <h3 class="mb-2">Para Nuevos Proyectos</h3>
                        <ol style="padding-left: var(--space-6);">
                            <li class="mb-1">Clona esta plantilla</li>
                            <li class="mb-1"><code>npm install</code></li>
                            <li class="mb-1"><code>npm start</code></li>
                            <li class="mb-1">¡Personaliza y crea!</li>
                        </ol>
                    </div>
                    <div class="card">
                        <h3 class="mb-2">Comandos Útiles</h3>
                        <ul style="padding-left: var(--space-6);">
                            <li class="mb-1"><code>npm start</code> - Desarrollo</li>
                            <li class="mb-1"><code>npm run build</code> - Producción</li>
                            <li class="mb-1"><code>npm run lint</code> - Revisar código</li>
                            <li class="mb-1"><code>npm run deploy</code> - Preparar deploy</li>
                        </ul>
                    </div>
                </div>

                <div class="alert alert-success mt-6">
                    <strong>💡 Consejo:</strong> Mantén esta plantilla actualizada y úsala como base para todos tus proyectos de The Odin Project.
                </div>
            </div>
        </div>
    `;

    // Actualizar navegación activa
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector('a[href="#about"]').classList.add('active');
}