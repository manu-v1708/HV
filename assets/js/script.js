    /* ============================================
    SCRIPT PRINCIPAL - PORTAFOLIO WEB
    ============================================ */

    // Esperamos a que el DOM esté completamente cargado antes de ejecutar el código
    document.addEventListener('DOMContentLoaded', function() {
        
        /* ============================================
        1. INICIALIZACIÓN DE VARIABLES
        ============================================ */
        
        // Obtenemos referencias a los elementos del DOM que vamos a manipular
        const contactForm = document.getElementById('contactForm');
        const btnLimpiar = document.getElementById('btnLimpiar');
        const btnScrollTop = document.getElementById('btnScrollTop');
        const checkboxRecordar = document.getElementById('recordarme');
        const welcomeMessage = document.getElementById('welcomeMessage');
        const welcomeText = document.getElementById('welcomeText');
        const successMessage = document.getElementById('successMessage');
        
        /* ============================================
        2. LOCAL STORAGE - CARGAR DATOS GUARDADOS
        ============================================ */
        
        /**
         * Al cargar la página, verificamos si hay datos guardados en localStorage
         * localStorage permite guardar datos en el navegador que persisten
         * incluso después de cerrar la pestaña
         */
        function cargarDatosGuardados() {
            // Verificamos si existe información guardada
            const datosGuardados = localStorage.getItem('datosContacto');
            
            if (datosGuardados) {
                // Convertimos el string JSON a objeto JavaScript
                const datos = JSON.parse(datosGuardados);
                
                // Rellenamos los campos del formulario con los datos guardados
                document.getElementById('nombre').value = datos.nombre || '';
                document.getElementById('email').value = datos.email || '';
                document.getElementById('telefono').value = datos.telefono || '';
                
                // Mostramos mensaje de bienvenida personalizado
                if (datos.nombre) {
                    welcomeText.textContent = `¡Bienvenido de nuevo, ${datos.nombre}! Tus datos han sido recuperados.`;
                    welcomeMessage.style.display = 'block';
                    
                    // Ocultamos el mensaje después de 5 segundos
                    setTimeout(() => {
                        welcomeMessage.style.display = 'none';
                    }, 5000);
                }
                
                // Marcamos el checkbox si estaba marcado
                checkboxRecordar.checked = true;
            }
        }
        
        // Ejecutamos la función al cargar la página
        cargarDatosGuardados();
        
        /* ============================================
        3. MANEJO DEL FORMULARIO DE CONTACTO
        ============================================ */
        
        /**
         * Esta función se ejecuta cuando el usuario envía el formulario
         * Previene el envío real y maneja los datos localmente
         */
        contactForm.addEventListener('submit', function(evento) {
            // Prevenimos que el formulario se envíe de forma tradicional
            evento.preventDefault();
            
            // Obtenemos los valores de todos los campos
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;
            const asunto = document.getElementById('asunto').value;
            const mensaje = document.getElementById('mensaje').value;
            const recordar = checkboxRecordar.checked;
            
            // Validación básica adicional
            if (!nombre || !email || !asunto || !mensaje) {
                alert('Por favor, completa todos los campos obligatorios.');
                return;
            }
            
            // Validación de email con expresión regular
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, ingresa un email válido.');
                return;
            }
            
            /* ============================================
            GUARDAR EN LOCAL STORAGE
            ============================================ */
            
            // Si el usuario marcó "recordar datos", guardamos en localStorage
            if (recordar) {
                const datosParaGuardar = {
                    nombre: nombre,
                    email: email,
                    telefono: telefono,
                    fechaGuardado: new Date().toISOString() // Guardamos la fecha
                };
                
                // Convertimos el objeto a string JSON y lo guardamos
                localStorage.setItem('datosContacto', JSON.stringify(datosParaGuardar));
                
                console.log('✅ Datos guardados en localStorage:', datosParaGuardar);
            }
            
            /* ============================================
            GUARDAR MENSAJE EN LOCAL STORAGE
            ============================================ */
            
            // Guardamos el mensaje enviado en un historial
            // Primero obtenemos el historial existente
            let historialMensajes = localStorage.getItem('historialMensajes');
            historialMensajes = historialMensajes ? JSON.parse(historialMensajes) : [];
            
            // Creamos el objeto del nuevo mensaje
            const nuevoMensaje = {
                nombre: nombre,
                email: email,
                telefono: telefono,
                asunto: asunto,
                mensaje: mensaje,
                fecha: new Date().toLocaleString('es-CO', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                }),
                id: Date.now() // ID único basado en timestamp
            };
            
            // Agregamos el nuevo mensaje al historial
            historialMensajes.push(nuevoMensaje);
            
            // Limitamos el historial a los últimos 10 mensajes
            if (historialMensajes.length > 10) {
                historialMensajes = historialMensajes.slice(-10);
            }
            
            // Guardamos el historial actualizado
            localStorage.setItem('historialMensajes', JSON.stringify(historialMensajes));
            
            console.log('📧 Mensaje guardado en historial:', nuevoMensaje);
            
            /* ============================================
            MOSTRAR MENSAJE DE ÉXITO
            ============================================ */
            
            // Mostramos el mensaje de éxito con animación
            successMessage.style.display = 'block';
            successMessage.classList.add('animate__animated', 'animate__fadeIn');
            
            // Limpiamos solo los campos de asunto y mensaje
            // (dejamos nombre, email y teléfono si están recordados)
            document.getElementById('asunto').value = '';
            document.getElementById('mensaje').value = '';
            
            // Desplazamos suavemente hacia el mensaje de éxito
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Ocultamos el mensaje después de 8 segundos
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 8000);
            
            // Logging para desarrollo (puedes ver esto en la consola del navegador)
            console.log('📋 Formulario enviado con los siguientes datos:');
            console.log('Nombre:', nombre);
            console.log('Email:', email);
            console.log('Teléfono:', telefono);
            console.log('Asunto:', asunto);
            console.log('Mensaje:', mensaje);
            console.log('Recordar datos:', recordar);
        });
        
        /* ============================================
        4. BOTÓN LIMPIAR DATOS
        ============================================ */
        
        /**
         * Esta función limpia el formulario Y elimina los datos de localStorage
         */
        btnLimpiar.addEventListener('click', function() {
            // Confirmamos con el usuario antes de borrar
            const confirmar = confirm('¿Estás seguro de que deseas limpiar todos los datos guardados?');
            
            if (confirmar) {
                // Limpiamos el formulario
                contactForm.reset();
                
                // Eliminamos los datos guardados de localStorage
                localStorage.removeItem('datosContacto');
                
                // Ocultamos el mensaje de bienvenida si está visible
                welcomeMessage.style.display = 'none';
                
                // Mostramos confirmación
                alert('✅ Todos los datos han sido eliminados.');
                
                console.log('🗑️ Datos de localStorage eliminados');
            }
        });
        
        /* ============================================
        5. BOTÓN VOLVER ARRIBA (SCROLL TO TOP)
        ============================================ */
        
        /**
         * Mostramos/ocultamos el botón según el scroll de la página
         */
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                // Si el usuario ha bajado más de 300px, mostramos el botón
                btnScrollTop.classList.add('show');
            } else {
                // Si está arriba, ocultamos el botón
                btnScrollTop.classList.remove('show');
            }
        });
        
        /**
         * Al hacer clic, volvemos suavemente al inicio
         */
        btnScrollTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Scroll suave
            });
        });
        
        /* ============================================
        6. NAVEGACIÓN SUAVE (SMOOTH SCROLL)
        ============================================ */
        
        /**
         * Hace que los enlaces de navegación se desplacen suavemente
         * a las secciones correspondientes
         */
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                
                // Si el href es solo "#", no hacemos nada
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Calculamos la posición considerando la altura de la navbar
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // En móviles, cerramos el menú hamburguesa después de hacer clic
                    const navbarCollapse = document.getElementById('navbarNav');
                    if (navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                }
            });
        });
        
        /* ============================================
        7. ANIMACIÓN DE BARRAS DE PROGRESO
        ============================================ */
        
        /**
         * Anima las barras de progreso cuando el usuario las ve
         * Usa Intersection Observer API para detectar visibilidad
         */
        const progressBars = document.querySelectorAll('.progress-bar');
        
        const observerOptions = {
            threshold: 0.5 // Se activa cuando el 50% del elemento es visible
        };
        
        const progressObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // El elemento es visible, iniciamos la animación
                    const progressBar = entry.target;
                    const targetWidth = progressBar.style.width;
                    
                    // Empezamos desde 0
                    progressBar.style.width = '0%';
                    
                    // Animamos hasta el valor objetivo
                    setTimeout(() => {
                        progressBar.style.width = targetWidth;
                    }, 100);
                    
                    // Dejamos de observar este elemento
                    progressObserver.unobserve(progressBar);
                }
            });
        }, observerOptions);
        
        // Observamos todas las barras de progreso
        progressBars.forEach(bar => {
            progressObserver.observe(bar);
        });
        
        /* ============================================
        8. DESTACAR SECCIÓN ACTIVA EN NAVEGACIÓN
        ============================================ */
        
        /**
         * Resalta el enlace del menú correspondiente a la sección visible
         */
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        function highlightNavigation() {
            const scrollPosition = window.scrollY + 200;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    // Removemos la clase active de todos los enlaces
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                    });
                    
                    // Agregamos la clase active al enlace correspondiente
                    const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        }
        
        // Ejecutamos al hacer scroll
        window.addEventListener('scroll', highlightNavigation);
        
        /* ============================================
        9. FUNCIONES PARA MOSTRAR HISTORIAL DE MENSAJES
        ============================================ */
        
        /**
         * Función para mostrar el historial de mensajes guardados
         * (Puedes llamar esta función desde la consola: mostrarHistorial())
         */
        window.mostrarHistorial = function() {
            const historial = localStorage.getItem('historialMensajes');
            
            if (historial) {
                const mensajes = JSON.parse(historial);
                
                console.log('📬 HISTORIAL DE MENSAJES:');
                console.log('═══════════════════════════════════════');
                
                mensajes.forEach((msg, index) => {
                    console.log(`\n${index + 1}. Mensaje de ${msg.nombre}`);
                    console.log(`   Email: ${msg.email}`);
                    console.log(`   Asunto: ${msg.asunto}`);
                    console.log(`   Fecha: ${msg.fecha}`);
                    console.log(`   Mensaje: ${msg.mensaje}`);
                    console.log('   ─────────────────────────────────────');
                });
                
                console.log(`\nTotal de mensajes: ${mensajes.length}`);
            } else {
                console.log('📭 No hay mensajes en el historial');
            }
        };
        
        /**
         * Función para limpiar el historial de mensajes
         * (Puedes llamar esta función desde la consola: limpiarHistorial())
         */
        window.limpiarHistorial = function() {
            const confirmar = confirm('¿Deseas eliminar todo el historial de mensajes?');
            
            if (confirmar) {
                localStorage.removeItem('historialMensajes');
                console.log('🗑️ Historial de mensajes eliminado');
                alert('Historial eliminado correctamente');
            }
        };
        
        /* ============================================
        10. ESTADÍSTICAS Y INFORMACIÓN DE STORAGE
        ============================================ */
        
        /**
         * Función para mostrar estadísticas de localStorage
         * (Puedes llamar esta función desde la consola: mostrarEstadisticas())
         */
        window.mostrarEstadisticas = function() {
            console.log('📊 ESTADÍSTICAS DE LOCAL STORAGE:');
            console.log('═══════════════════════════════════════');
            
            // Tamaño total usado
            let totalSize = 0;
            for (let key in localStorage) {
                if (localStorage.hasOwnProperty(key)) {
                    totalSize += localStorage[key].length + key.length;
                }
            }
            
            console.log(`Espacio usado: ${(totalSize / 1024).toFixed(2)} KB`);
            console.log(`Número de items: ${localStorage.length}`);
            
            // Listamos todos los items
            console.log('\nItems guardados:');
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                const value = localStorage.getItem(key);
                const size = (value.length / 1024).toFixed(2);
                console.log(`  - ${key}: ${size} KB`);
            }
        };
        
        /* ============================================
        11. MENSAJE DE INICIO EN CONSOLA
        ============================================ */
        
        console.log('🚀 Portafolio Web Cargado Exitosamente');
        console.log('═══════════════════════════════════════════════════');
        console.log('💡 Funciones disponibles en la consola:');
        console.log('   - mostrarHistorial()    → Ver mensajes guardados');
        console.log('   - limpiarHistorial()    → Eliminar todos los mensajes');
        console.log('   - mostrarEstadisticas() → Ver uso de localStorage');
        console.log('═══════════════════════════════════════════════════');
        
        // Mostramos estadísticas iniciales
        const datosGuardados = localStorage.getItem('datosContacto');
        const historialMensajes = localStorage.getItem('historialMensajes');
        
        if (datosGuardados || historialMensajes) {
            console.log('✅ Datos encontrados en localStorage');
            if (datosGuardados) console.log('   → Datos de contacto guardados');
            if (historialMensajes) {
                const mensajes = JSON.parse(historialMensajes);
                console.log(`   → ${mensajes.length} mensaje(s) en historial`);
            }
        } else {
            console.log('📭 No hay datos guardados en localStorage');
        }
        
        /* ============================================
        12. COOKIES - EJEMPLO DE USO (OPCIONAL)
        ============================================ */
        
        /**
         * Funciones helper para trabajar con cookies
         * Las cookies son otra forma de almacenar datos en el navegador
         */
        
        // Función para crear una cookie
        window.setCookie = function(nombre, valor, dias) {
            const fecha = new Date();
            fecha.setTime(fecha.getTime() + (dias * 24 * 60 * 60 * 1000));
            const expira = "expires=" + fecha.toUTCString();
            document.cookie = nombre + "=" + valor + ";" + expira + ";path=/";
            console.log(`🍪 Cookie creada: ${nombre} = ${valor}`);
        };
        
        // Función para leer una cookie
        window.getCookie = function(nombre) {
            const nombreBuscar = nombre + "=";
            const cookies = document.cookie.split(';');
            
            for(let i = 0; i < cookies.length; i++) {
                let cookie = cookies[i];
                while (cookie.charAt(0) === ' ') {
                    cookie = cookie.substring(1);
                }
                if (cookie.indexOf(nombreBuscar) === 0) {
                    return cookie.substring(nombreBuscar.length, cookie.length);
                }
            }
            return null;
        };
        
        // Función para eliminar una cookie
        window.deleteCookie = function(nombre) {
            document.cookie = nombre + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            console.log(`🗑️ Cookie eliminada: ${nombre}`);
        };
        
        /**
         * Ejemplo de uso de cookies: Guardar el tema preferido del usuario
         * (Esto es solo un ejemplo, no está implementado en el diseño)
         */
        
        // Verificar si existe una cookie de preferencia de tema
        const temaPreferido = getCookie('tema');
        if (temaPreferido) {
            console.log(`🎨 Tema preferido del usuario: ${temaPreferido}`);
        } else {
            // Si no existe, creamos una por defecto
            setCookie('tema', 'claro', 365); // Válida por 1 año
        }
        
        // Cookie para contar visitas
        let visitas = getCookie('numeroVisitas');
        if (visitas) {
            visitas = parseInt(visitas) + 1;
        } else {
            visitas = 1;
        }
        setCookie('numeroVisitas', visitas, 365);
        console.log(`👁️ Número de visitas: ${visitas}`);
        
        /* ============================================
        13. DETECTOR DE ONLINE/OFFLINE
        ============================================ */
        
        /**
         * Detecta si el usuario pierde conexión a internet
         */
        window.addEventListener('online', function() {
            console.log('✅ Conexión a internet restaurada');
        });
        
        window.addEventListener('offline', function() {
            console.log('❌ Sin conexión a internet');
            alert('⚠️ Se ha perdido la conexión a internet. Los datos se guardarán localmente.');
        });
        
        /* ============================================
        14. PREVENIR PÉRDIDA DE DATOS
        ============================================ */
        
        /**
         * Advertir al usuario si intenta cerrar la página con el formulario lleno
         */
        window.addEventListener('beforeunload', function(e) {
            const mensaje = document.getElementById('mensaje').value;
            
            // Si hay texto en el mensaje y no está guardado
            if (mensaje.length > 10) {
                e.preventDefault();
                e.returnValue = '';
                return '';
            }
        });
        
    }); // Fin del DOMContentLoaded

    /* ============================================
    FUNCIONES GLOBALES ADICIONALES
    ============================================ */

    /**
     * Función para exportar todos los datos de localStorage
     * Útil para hacer backup
     */
    window.exportarDatos = function() {
        const datos = {};
        
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            datos[key] = localStorage.getItem(key);
        }
        
        // Convertimos a JSON con formato legible
        const json = JSON.stringify(datos, null, 2);
        
        // Creamos un archivo descargable
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup-portafolio-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        console.log('📦 Datos exportados correctamente');
    };

    /**
     * Función para importar datos a localStorage
     */
    window.importarDatos = function(jsonString) {
        try {
            const datos = JSON.parse(jsonString);
            
            for (let key in datos) {
                localStorage.setItem(key, datos[key]);
            }
            
            console.log('📥 Datos importados correctamente');
            alert('✅ Datos importados. Recarga la página para ver los cambios.');
        } catch (error) {
            console.error('❌ Error al importar datos:', error);
            alert('❌ Error: El formato del archivo no es válido');
        }
    };

    console.log('✨ Todas las funcionalidades cargadas correctamente');
    console.log('📚 Para ver todas las funciones disponibles, escribe "help()" en la consola');

    // Función de ayuda
    window.help = function() {
        console.log('\n📖 GUÍA DE FUNCIONES DISPONIBLES:');
        console.log('═══════════════════════════════════════════════════');
        console.log('LOCAL STORAGE:');
        console.log('  mostrarHistorial()     - Ver mensajes guardados');
        console.log('  limpiarHistorial()     - Eliminar mensajes');
        console.log('  mostrarEstadisticas()  - Ver uso de storage');
        console.log('  exportarDatos()        - Descargar backup');
        console.log('\nCOOKIES:');
        console.log('  setCookie(nombre, valor, dias)  - Crear cookie');
        console.log('  getCookie(nombre)               - Leer cookie');
        console.log('  deleteCookie(nombre)            - Eliminar cookie');
        console.log('═══════════════════════════════════════════════════\n');
    };