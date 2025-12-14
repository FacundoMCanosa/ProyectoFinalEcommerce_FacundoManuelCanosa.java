package com.gamerzone.backend.controller;

import com.gamerzone.backend.model.Producto;
import com.gamerzone.backend.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity; 
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "*") 
public class ProductoController {

    @Autowired
    private ProductoService productoService;

    @GetMapping
    public List<Producto> listar() {
        return productoService.listarProductos();
    }

    @PostMapping
    public Producto crear(@RequestBody Producto producto) {
        return productoService.guardarProducto(producto);
    }

    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarProducto(@PathVariable Long id) {
        try {
            productoService.borrarProducto(id);
            return ResponseEntity.ok().build(); // Devuelve 200 OK si borró bien
        } catch (Exception e) {
            // Si falla (ej: tiene pedidos), devuelve error 500 con mensaje
            return ResponseEntity.internalServerError()
                    .body("No se puede eliminar: El producto tiene pedidos asociados o no existe.");
        }
    }
}