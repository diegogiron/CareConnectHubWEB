// ==========================================
// CARECONNECT - FUNCIONALIDAD PRINCIPAL
// JavaScript para mejorar la experiencia de usuario
// ==========================================

// Configuración inicial cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    inicializarAplicacion();
});

// Función principal de inicialización
function inicializarAplicacion() {
    // Animaciones suaves al hacer scroll
    configurarAnimacionesScroll();
    
    // Validaciones de formularios
    configurarValidacionesFormularios();
    
    // Efectos de hover mejorados
    configurarEfectosInteractivos();
    
    // Sistema de notificaciones
    inicializarNotificaciones();
    
    // Funcionalidad específica del dashboard
    if (document.querySelector('.sidebar')) {
        inicializarDashboard();
    }
}

// ========== ANIMACIONES AL HACER SCROLL ==========
function configurarAnimacionesScroll() {
    // Observer para animaciones cuando los elementos entran en pantalla
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Aplicar observer a tarjetas y secciones
    const elementos = document.querySelectorAll('.card-hover, .section-title, .service-img-card');
    elementos.forEach(el => observer.observe(el));
}

// ========== VALIDACIONES DE FORMULARIOS ==========
function configurarValidacionesFormularios() {
    // Validación en tiempo real para el formulario de registro
    const formularioRegistro = document.querySelector('#formulario-registro');
    if (formularioRegistro) {
        const campos = formularioRegistro.querySelectorAll('input[required]');
        
        campos.forEach(campo => {
            campo.addEventListener('blur', validarCampo);
            campo.addEventListener('input', limpiarErrores);
        });
    }

    // Validación para el formulario de contacto
    const formularioContacto = document.querySelector('#formulario-contacto');
    if (formularioContacto) {
        formularioContacto.addEventListener('submit', enviarContacto);
    }
}

// Función para validar cada campo individual
function validarCampo(evento) {
    const campo = evento.target;
    const valor = campo.value.trim();
    let esValido = true;
    let mensajeError = '';

    // Limpiar errores anteriores
    limpiarErroresCampo(campo);

    // Validaciones específicas por tipo de campo
    if (campo.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(valor)) {
            esValido = false;
            mensajeError = 'Por favor ingresa un correo válido';
        }
    }

    if (campo.type === 'password') {
        if (valor.length < 6) {
            esValido = false;
            mensajeError = 'La contraseña debe tener al menos 6 caracteres';
        }
    }

    if (campo.name === 'nombre' && valor.length < 2) {
        esValido = false;
        mensajeError = 'El nombre debe tener al menos 2 caracteres';
    }

    // Mostrar error si es necesario
    if (!esValido) {
        mostrarErrorCampo(campo, mensajeError);
    }
}

// Función para limpiar errores de un campo específico
function limpiarErroresCampo(campo) {
    campo.classList.remove('is-invalid');
    const errorAnterior = campo.parentNode.querySelector('.error-message');
    if (errorAnterior) {
        errorAnterior.remove();
    }
}

// Función para mostrar error en un campo
function mostrarErrorCampo(campo, mensaje) {
    campo.classList.add('is-invalid');
    
    const divError = document.createElement('div');
    divError.className = 'error-message text-danger small mt-1';
    divError.textContent = mensaje;
    
    campo.parentNode.appendChild(divError);
}

// Función para limpiar todos los errores
function limpiarErrores(evento) {
    limpiarErroresCampo(evento.target);
}

// ========== EFECTOS INTERACTIVOS ==========
function configurarEfectosInteractivos() {
    // Efecto de partículas en el hero
    crearEfectoParticulas();
    
    // Efecto de typing para títulos
    iniciarEfectoTyping();
    
    // Contador animado para estadísticas
    animarContadores();
}

// Efecto de escritura automática para títulos
function iniciarEfectoTyping() {
    const titulo = document.querySelector('.hero-full h1');
    if (titulo && !titulo.dataset.typed) {
        const textoOriginal = titulo.textContent;
        titulo.textContent = '';
        titulo.dataset.typed = 'true';
        
        let i = 0;
        const velocidad = 100; // milisegundos por carácter
        
        function escribir() {
            if (i < textoOriginal.length) {
                titulo.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(escribir, velocidad);
            }
        }
        
        // Empezar después de un pequeño delay
        setTimeout(escribir, 500);
    }
}

// Animación de contadores para estadísticas
function animarContadores() {
    const contadores = document.querySelectorAll('[data-count]');
    
    contadores.forEach(contador => {
        const objetivo = parseInt(contador.dataset.count);
        const duracion = 2000; // 2 segundos
        const incremento = objetivo / (duracion / 16); // 60 FPS
        let actual = 0;
        
        const animar = () => {
            if (actual < objetivo) {
                actual += incremento;
                contador.textContent = Math.floor(actual).toLocaleString();
                requestAnimationFrame(animar);
            } else {
                contador.textContent = objetivo.toLocaleString();
            }
        };
        
        // Iniciar cuando el elemento sea visible
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animar();
                observer.unobserve(contador);
            }
        });
        
        observer.observe(contador);
    });
}

// ========== SISTEMA DE NOTIFICACIONES ==========
function inicializarNotificaciones() {
    // Crear contenedor de notificaciones si no existe
    if (!document.querySelector('.notifications-container')) {
        const container = document.createElement('div');
        container.className = 'notifications-container position-fixed top-0 end-0 p-3';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
    }
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje, tipo = 'success', duracion = 4000) {
    const container = document.querySelector('.notifications-container');
    
    const notificacion = document.createElement('div');
    notificacion.className = `alert alert-${tipo} alert-dismissible fade show shadow-sm`;
    notificacion.style.minWidth = '300px';
    notificacion.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi bi-check-circle-fill me-2"></i>
            <span>${mensaje}</span>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    container.appendChild(notificacion);
    
    // Auto-remover después del tiempo especificado
    setTimeout(() => {
        if (notificacion && notificacion.parentNode) {
            notificacion.remove();
        }
    }, duracion);
}

// ========== FUNCIONALIDAD DEL DASHBOARD ==========
function inicializarDashboard() {
    // Actualizar saludo basado en la hora
    actualizarSaludo();
    
    // Configurar gráficos si existen
    configurarGraficos();
    
    // Sistema de recordatorios
    verificarCitasPendientes();
}

// Actualizar saludo según la hora del día
function actualizarSaludo() {
    const elementoSaludo = document.querySelector('[data-saludo]');
    if (elementoSaludo) {
        const hora = new Date().getHours();
        let saludo;
        
        if (hora < 12) {
            saludo = '¡Buenos días';
        } else if (hora < 18) {
            saludo = '¡Buenas tardes';
        } else {
            saludo = '¡Buenas noches';
        }
        
        elementoSaludo.textContent = saludo + ', María!';
    }
}

// Verificar citas pendientes y mostrar recordatorios
function verificarCitasPendientes() {
    // Simulación de verificación de citas
    const ahora = new Date();
    const proximaCita = new Date(ahora.getTime() + (24 * 60 * 60 * 1000)); // Mañana
    
    if (document.querySelector('.sidebar')) {
        setTimeout(() => {
            mostrarNotificacion(
                'Tienes una cita mañana a las 10:00 AM con Dr. Carlos Ruiz', 
                'info', 
                6000
            );
        }, 3000);
    }
}

// ========== FUNCIONES AUXILIARES ==========

// Función para envío de formulario de contacto
function enviarContacto(evento) {
    evento.preventDefault();
    
    // Simular envío
    const botonEnviar = evento.target.querySelector('button[type="submit"]');
    const textoOriginal = botonEnviar.textContent;
    
    // Mostrar estado de carga
    botonEnviar.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';
    botonEnviar.disabled = true;
    
    // Simular tiempo de envío
    setTimeout(() => {
        mostrarNotificacion('¡Mensaje enviado correctamente! Te responderemos pronto.', 'success');
        evento.target.reset();
        
        // Restaurar botón
        botonEnviar.textContent = textoOriginal;
        botonEnviar.disabled = false;
    }, 2000);
}

// Función para crear efecto de partículas
function crearEfectoParticulas() {
    const hero = document.querySelector('.hero-full');
    if (hero && !hero.querySelector('.particles')) {
        const particles = document.createElement('div');
        particles.className = 'particles position-absolute w-100 h-100';
        particles.style.top = '0';
        particles.style.left = '0';
        particles.style.pointerEvents = 'none';
        
        // Crear partículas individuales
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(255,255,255,0.4);
                border-radius: 50%;
                animation: floatParticle ${5 + Math.random() * 10}s infinite linear;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
            `;
            particles.appendChild(particle);
        }
        
        hero.appendChild(particles);
    }
}

// Añadir estilos CSS para las animaciones de partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes floatParticle {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Exportar funciones para uso global
window.CareConnect = {
    mostrarNotificacion,
    validarCampo,
    limpiarErrores
};