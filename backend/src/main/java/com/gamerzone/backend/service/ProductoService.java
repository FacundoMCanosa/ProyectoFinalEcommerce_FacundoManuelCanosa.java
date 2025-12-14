package com.gamerzone.backend.service;

import com.gamerzone.backend.model.Producto;
import com.gamerzone.backend.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductoService {
    @Autowired
    private ProductoRepository productoRepository;

    public List<Producto> listarProductos() {
        return productoRepository.findAll();
    }

    public Producto guardarProducto(Producto producto) {
        return productoRepository.save(producto);
    }
    
    
    public void borrarProducto(Long id) {
    productoRepository.deleteById(id);
    }
}