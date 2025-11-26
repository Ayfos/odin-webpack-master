export function initProjects(container) {
    container.innerHTML = `
        <div class="container">
            <div class="card">
                <div class="card-header">
                    <h1 class="card-title">💼 Proyectos</h1>
                </div>
                <p>Esta sección puede mostrar tus proyectos. Aquí hay un ejemplo:</p>
                
                <div class="grid grid-3 mt-6">
                    <div class="card">
                        <h3>Restaurant Page</h3>
                        <p>Página web responsiva para un restaurante con menú dinámico.</p>
                        <button class="btn btn-sm mt-4">Ver Proyecto</button>
                    </div>
                    <div class="card">
                        <h3>Weather App</h3>
                        <p>Aplicación del clima con API integration y geolocalización.</p>
                        <button class="btn btn-sm mt-4">Ver Proyecto</button>
                    </div>
                    <div class="card">
                        <h3>Todo List</h3>
                        <p>Lista de tareas con persistencia local y filtros.</p>
                        <button class="btn btn-sm mt-4">Ver Proyecto</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Actualizar navegación activa
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector('a[href="#projects"]').classList.add('active');
}