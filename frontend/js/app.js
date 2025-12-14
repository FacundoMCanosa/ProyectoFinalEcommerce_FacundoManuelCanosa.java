// CONFIGURACIÓN
const API_BASE = "http://localhost:8080/api";
let USUARIO_ACTUAL = null; // Guardará el objeto usuario (id, nombre, email)
let carrito = []; 

// =========================================
// 1. SISTEMA DE AUTENTICACIÓN (LOGIN/REGISTRO)
// =========================================

// Verificar sesión al iniciar
document.addEventListener("DOMContentLoaded", () => {
    const usuarioGuardado = localStorage.getItem("usuarioGamerZone");
    if (usuarioGuardado) {
        USUARIO_ACTUAL = JSON.parse(usuarioGuardado);
        ingresarAlSistema();
    } else {
        // Se queda en la pantalla de login por defecto
    }
});

async function iniciarSesion() {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;
    const errorMsg = document.getElementById('login-error');

    if(!email || !pass) {
        errorMsg.innerText = "Completa todos los campos";
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/usuarios/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: pass })
        });

        if(res.ok) {
            const usuario = await res.json();
            guardarSesion(usuario);
        } else {
            errorMsg.innerText = "Credenciales incorrectas";
        }
    } catch (error) {
        errorMsg.innerText = "Error de conexión con el servidor";
    }
}

async function registrarUsuario() {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;
    const errorMsg = document.getElementById('login-error');

    if(!email || !pass) {
        errorMsg.innerText = "Ingresa email y contraseña para registrarte";
        return;
    }

    // Nombre por defecto toma la parte antes del @ del email
    const nombre = email.split('@')[0];

    try {
        const res = await fetch(`${API_BASE}/usuarios/registro`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre: nombre, email: email, password: pass })
        });

        if(res.ok) {
            const usuario = await res.json();
            alert("¡Registro exitoso! Iniciando sesión...");
            guardarSesion(usuario);
        } else {
            const txt = await res.text();
            errorMsg.innerText = txt;
        }
    } catch (error) {
        errorMsg.innerText = "Error al intentar registrarse";
    }
}

function guardarSesion(usuario) {
    USUARIO_ACTUAL = usuario;
    localStorage.setItem("usuarioGamerZone", JSON.stringify(usuario)); // Guardar en disco
    ingresarAlSistema();
}

function cerrarSesion() {
    localStorage.removeItem("usuarioGamerZone");
    USUARIO_ACTUAL = null;
    location.reload(); // Recargar página para volver al login
}

function ingresarAlSistema() {
    // Ocultar login, mostrar app
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app-content').classList.remove('hidden-section');
    
    // Mostrar nombre de usuario
    document.getElementById('user-display').innerText = `Hola, ${USUARIO_ACTUAL.nombre}`;
    
    // Cargar datos iniciales
    cargarCatalogo();
}

// =========================================
// 2. NAVEGACIÓN Y APP
// =========================================
function mostrarSeccion(idSeccion) {
    document.querySelectorAll('main > section').forEach(sec => {
        sec.classList.remove('active-section');
        sec.classList.add('hidden-section');
    });

    const seccion = document.getElementById(idSeccion);
    seccion.classList.remove('hidden-section');
    seccion.classList.add('active-section');

    if(idSeccion === 'catalogo') cargarCatalogo();
    if(idSeccion === 'admin-productos') cargarTablaAdmin();
    if(idSeccion === 'admin-pedidos') cargarHistorial();
}

// =========================================
// 3. LOGICA DE NEGOCIO (CATALOGO, CARRITO, PEDIDOS)
// =========================================

async function cargarCatalogo() {
    try {
        const res = await fetch(`${API_BASE}/productos`);
        const productos = await res.json();
        const contenedor = document.getElementById('lista-productos-cliente');
        contenedor.innerHTML = '';

        productos.forEach(p => {
            const sinStock = p.stock <= 0;
            const div = document.createElement('div');
            div.className = 'card';
            div.innerHTML = `
                <img src="${p.imagenUrl || 'https://via.placeholder.com/150'}" alt="${p.nombre}">
                <h3>${p.nombre}</h3>
                <p class="price">$${p.precio}</p>
                <p>Stock: ${p.stock}</p>
                <button class="btn-primary" onclick="agregarAlCarrito(${p.id}, '${p.nombre}', ${p.precio}, ${p.stock})" ${sinStock ? 'disabled' : ''}>
                    ${sinStock ? 'Agotado' : 'Agregar'}
                </button>
            `;
            contenedor.appendChild(div);
        });
    } catch (e) { console.error(e); }
}

function agregarAlCarrito(id, nombre, precio, stockMax) {
    const item = carrito.find(i => i.id === id);
    if(item) {
        if(item.cantidad < stockMax) item.cantidad++;
        else alert("Stock máximo alcanzado");
    } else {
        carrito.push({ id, nombre, precio, cantidad: 1, stockMax });
        
        alert(`¡"${nombre}" agregado al carrito exitosamente!`);
    }
    actualizarVistaCarrito();
}

function actualizarVistaCarrito() {
    const cont = document.getElementById('contador-carrito');
    const lista = document.getElementById('items-carrito');
    const totalSpan = document.getElementById('total-carrito');
    
    cont.innerText = carrito.reduce((sum, i) => sum + i.cantidad, 0);
    lista.innerHTML = '';
    let total = 0;

    carrito.forEach((item, idx) => {
        total += item.precio * item.cantidad;
        lista.innerHTML += `
            <div style="display:flex; justify-content:space-between; padding:5px; border-bottom:1px solid #444;">
                <span>${item.nombre} (x${item.cantidad})</span>
                <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
                <button class="btn-danger" onclick="eliminarDelCarrito(${idx})">X</button>
            </div>`;
    });
    totalSpan.innerText = total.toFixed(2);
}

function eliminarDelCarrito(idx) {
    carrito.splice(idx, 1);
    actualizarVistaCarrito();
}

function vaciarCarrito() {
    carrito = [];
    actualizarVistaCarrito();
}

async function realizarPedido() {
    if(carrito.length === 0) return alert("Carrito vacío");

    const pedidoDTO = {
        usuarioId: USUARIO_ACTUAL.id, // ¡USAMOS EL ID REAL DEL USUARIO LOGUEADO!
        items: carrito.map(i => ({ productoId: i.id, cantidad: i.cantidad }))
    };

    try {
        const res = await fetch(`${API_BASE}/pedidos`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(pedidoDTO)
        });

        if(res.ok) {
            const pedido = await res.json();
            alert(`Pedido #${pedido.id} confirmado. Total: $${pedido.total}`);
            vaciarCarrito();
            cargarCatalogo();
        } else {
            alert("Error al procesar el pedido (Revise stock)");
        }
    } catch (e) { alert("Error de conexión"); }
}

async function cargarHistorial() {
    // Usamos el ID dinámico del usuario logueado
    const res = await fetch(`${API_BASE}/pedidos/${USUARIO_ACTUAL.id}`);
    const pedidos = await res.json();
    const div = document.getElementById('admin-pedidos');
    div.innerHTML = '<h1>Mis Pedidos</h1>';
    
    if(pedidos.length === 0) div.innerHTML += "<p>Sin pedidos recientes.</p>";

    pedidos.forEach(p => {
        div.innerHTML += `
            <div style="background:#222; padding:15px; margin:10px; border-left:4px solid green;">
                <h3>Pedido #${p.id} - $${p.total}</h3>
                <p>Estado: ${p.estado} | Fecha: ${new Date(p.fecha).toLocaleDateString()}</p>
                <ul>${p.lineas.map(l => `<li>${l.producto.nombre} x${l.cantidad}</li>`).join('')}</ul>
            </div>`;
    });
}

// FUNCIONES ADMIN (Guardar/Eliminar Producto) - 

async function cargarTablaAdmin() {
    
      const res = await fetch(`${API_BASE}/productos`);
    const productos = await res.json();
    const tbody = document.getElementById('tabla-productos-admin');
    tbody.innerHTML = '';

    productos.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.id}</td>
            <td><img src="${p.imagenUrl || ''}" style="width:30px;"></td>
            <td>${p.nombre}</td>
            <td>$${p.precio}</td>
            <td>${p.stock}</td>
            <td><button class="btn-danger" onclick="eliminarProducto(${p.id})">X</button></td>
        `;
        tbody.appendChild(tr);
    });
}
// ... Agregar guardarProducto y eliminarProducto ...
async function guardarProducto() {
     const nuevoProducto = {
        nombre: document.getElementById('prod-nombre').value,
        categoria: document.getElementById('prod-categoria').value,
        descripcion: document.getElementById('prod-desc').value,
        imagenUrl: document.getElementById('prod-img').value,
        precio: parseFloat(document.getElementById('prod-precio').value),
        stock: parseInt(document.getElementById('prod-stock').value)
    };
     await fetch(`${API_BASE}/productos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoProducto)
     });
     cargarTablaAdmin();
     alert("Guardado");
}
async function eliminarProducto(id) {
    if(!confirm("¿Seguro que deseas eliminar este producto?")) return;
    
    try {
        const respuesta = await fetch(`${API_BASE}/productos/${id}`, { 
            method: 'DELETE' 
        });

        if (respuesta.ok) {
            alert("✅ Producto eliminado exitosamente.");
            cargarTablaAdmin();
            cargarCatalogo();
        } else {
            // Aquí leemos el mensaje de error que mandamos desde Java
            const mensajeError = await respuesta.text();
            alert("❌ Error: " + mensajeError);
        }
    } catch (error) {
        alert("Error de conexión con el servidor.");
    }
}