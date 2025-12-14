# 🎮 Proyecto Final: GamerZone E-commerce

Este repositorio contiene el Trabajo Final Integrador para el curso **"Back-End con Java"** del programa **Talento Tech**.

El proyecto consiste en el desarrollo de una aplicación web Full Stack para un E-commerce de videojuegos y periféricos ("GamerZone"), implementando una **API RESTful** robusta con Java Spring Boot y una interfaz de usuario dinámica.

**👨‍💻 Estudiante:** Facundo Manuel Canosa  
**🎓 Curso:** Talento Tech - Back-End Java

---

## 🚀 Descripción del Proyecto

**GamerZone** es una plataforma de comercio electrónico que simula la operación real de una tienda de tecnología. El sistema integra las tres capas fundamentales del desarrollo web:
1.  **Base de Datos (MySQL):** Persistencia de datos relacional.
2.  **Back-End (Java Spring Boot):** Lógica de negocio, validaciones, gestión de stock y seguridad básica.
3.  **Front-End (HTML/CSS/JS):** Interfaz SPA (Single Page Application) moderna y responsiva.

El objetivo principal es demostrar el dominio de la arquitectura **MVC**, el manejo de **APIs REST**, la inyección de dependencias y la integración Front-Back.

---

## ⚙️ Funcionalidades

### 👤 Usuario / Cliente
*   **Autenticación:** Sistema de Registro e Inicio de Sesión (Login) con persistencia de sesión local.
*   **Catálogo Interactivo:** Visualización de productos con imágenes, precios y stock en tiempo real.
*   **Carrito de Compras:** Agregar productos, calcular totales y gestión de cantidades validada por stock.
*   **Checkout (Pedidos):** Confirmación de compra que descuenta stock en la base de datos y genera una orden.
*   **Historial:** Visualización de pedidos anteriores realizados por el usuario.

### 🛡️ Administración (Back-Office)
*   **Gestión de Inventario:** Formulario para dar de alta nuevos productos con validación de campos.
*   **Control de Stock:** Visualización del stock actual en tabla.
*   **Eliminación de Productos:** Capacidad de borrar productos (con validación de integridad referencial: no permite borrar productos que ya tienen ventas asociadas).

---

## 🛠️ Tecnologías Utilizadas

### Backend
*   **Lenguaje:** Java 17 (o superior)
*   **Framework:** Spring Boot 3+
*   **ORM:** Hibernate / Spring Data JPA
*   **Gestor de Dependencias:** Maven

### Base de Datos
*   **Motor:** MySQL 8
*   **Herramienta:** MySQL Workbench

### Frontend
*   **Estructura:** HTML5 Semántico
*   **Estilos:** CSS3 (Diseño Flexbox/Grid con temática Dark/Gamer)
*   **Lógica:** JavaScript (ES6+), Fetch API para consumo de endpoints.

---

## 📋 Requisitos de Instalación

Para ejecutar este proyecto localmente, necesitas tener instalado:

1.  **Java JDK** (versión 17 o 21).
2.  **Visual Studio Code**.
3.  **MySQL Server** y **MySQL Workbench**.

### Extensiones recomendadas para VS Code:
*   **Extension Pack for Java** (Microsoft).
*   **Spring Boot Extension Pack** (VMware).
*   **Live Server** (Ritwick Dey) - *Para ejecutar el Frontend*.

---

## 🚀 Guía de Ejecución (Paso a Paso)

### 1. Configuración de Base de Datos
El proyecto está configurado para crear la base de datos automáticamente.
1.  Asegúrate de que tu servicio MySQL esté corriendo.
2.  Abre el archivo: `backend/src/main/resources/application.properties`.
3.  **IMPORTANTE:** Modifica la siguiente línea con **TU contraseña** de MySQL:
    ```properties
    spring.datasource.password=TU_CONTRASEÑA_AQUI
    ```

### 2. Ejecutar el Backend (API)
1.  Abre la carpeta del proyecto en **Visual Studio Code**.
2.  Espera a que carguen las dependencias de Maven.
3.  Abre el archivo principal: `backend/src/main/java/com/gamerzone/backend/BackendApplication.java`.
4.  Haz clic en el botón **"Run"** o **"Play"** (arriba a la derecha).
5.  Verifica en la terminal que aparezca: `Tomcat initialized with port 8080`.

### 3. Ejecutar el Frontend
1.  Ve a la carpeta `frontend`.
2.  Haz clic derecho sobre el archivo `index.html`.
3.  Selecciona la opción **"Open with Live Server"**.
4.  El navegador se abrirá automáticamente en la dirección del login.

---

## 🔄 Flujo de Uso (Escenario de Prueba)

1.  **Registro:** Al abrir la web, regístrate con un email y contraseña. El sistema te logueará automáticamente.
2.  **Explorar:** Navega por el catálogo. Intenta agregar productos al carrito.
3.  **Administración:**
    *   Ve al menú "Gestión de Productos".
    *   Crea un producto nuevo (ej: "Mouse Gamer", Precio: 50, Stock: 5).
    *   Vuelve al catálogo y verás el producto nuevo.
4.  **Compra:** Agrega el producto nuevo al carrito y confirma el pedido.
5.  **Verificación:**
    *   Ve a "Historial" para ver tu orden.
    *   Ve a "Gestión de Productos" y notarás que el stock bajó.
    *   Intenta eliminar ese producto (El sistema debería impedirlo por seguridad de datos).

---

