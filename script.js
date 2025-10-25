// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Elementos de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    const modals = document.querySelectorAll('.modal');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    // Función para mostrar sección de contenido
    function showContentSection(sectionId) {
        // Ocultar todas las secciones
        contentSections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Mostrar la sección seleccionada
        const targetSection = document.getElementById(`content-${sectionId}`);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }
    
    // Función para mostrar modal
    function showModal(modalId) {
        const modal = document.getElementById(`modal-${modalId}`);
        if (modal) {
            modal.style.display = 'block';
        }
    }
    
    // Función para cerrar modales
    function closeModals() {
        modals.forEach(modal => {
            modal.style.display = 'none';
        });
    }
    
    // Event listeners para enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            
            // Si es la sección de inicio, mostrarla como contenido principal
            if (section === 'inicio') {
                showContentSection(section);
            } else {
                // Para otras secciones, puedes elegir mostrar como contenido o modal
                // Por defecto, las mostramos como contenido principal
                showContentSection(section);
                // Si prefieres modales, descomenta la siguiente línea:
                // showModal(section);
            }
        });
    });
    
    // Event listeners para cerrar modales
    closeModalButtons.forEach(button => {
        button.addEventListener('click', closeModals);
    });
    
    // Cerrar modal al hacer clic fuera del contenido
    window.addEventListener('click', function(e) {
        modals.forEach(modal => {
            if (e.target === modal) {
                closeModals();
            }
        });
    });
    
    // Funcionalidad para copiar información de contacto
    const copyButtons = document.querySelectorAll('.btn-copy');
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const textToCopy = this.getAttribute('data-copy');
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Feedback visual
                const originalText = this.textContent;
                this.textContent = '¡Copiado!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            });
        });
    });
    
    // Mostrar la sección de inicio al cargar la página
    showContentSection('inicio');
});