// Importaciones de estilos
import './styles/main.css';
import './styles/header.css';
import './styles/footer.css';

// Importaciones de módulos
import { initHome } from './modules/home.js';
import { initAbout } from './modules/about.js';
import { initProjects } from './modules/projects.js';
import { initContact } from './modules/contact.js';

console.log('🚀 Plantilla Odin Master inicializada!');

// Configuración de rutas
class Router {
    constructor() {
        this.routes = {
            '#home': initHome,
            '#about': initAbout,
            '#projects': initProjects,
            '#contact': initContact
        };
        this.init();
    }

    init() {
        // Navegación inicial
        this.navigate(window.location.hash || '#home');
        
        // Listeners de navegación
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const hash = e.target.getAttribute('href');
                this.navigate(hash);
                window.history.pushState(null, null, hash);
            });
        });

        // Navegación con botones atrás/adelante
        window.addEventListener('popstate', () => {
            this.navigate(window.location.hash);
        });

        // Mobile menu toggle
        const navToggle = document.querySelector('.nav-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        if (navToggle && navLinks) {
            navToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav') && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    navigate(hash) {
        const content = document.getElementById('content');
        const module = this.routes[hash] || this.routes['#home'];
        
        if (content && module) {
            content.innerHTML = '';
            module(content);
        }
    }
}

// Iniciar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new Router();
});

// Manejar errores globales
window.addEventListener('error', (e) => {
    console.error('Error global:', e.error);
});