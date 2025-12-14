package com.gamerzone.backend.service;

import com.gamerzone.backend.dto.PedidoDTO;
import com.gamerzone.backend.model.*;
import com.gamerzone.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class PedidoService {

    @Autowired private PedidoRepository pedidoRepository;
    @Autowired private ProductoRepository productoRepository;
    @Autowired private UsuarioRepository usuarioRepository;

    @Transactional // Si algo falla, deshace todos los cambios en la BD
    public Pedido crearPedido(PedidoDTO datos) {
        Usuario usuario = usuarioRepository.findById(datos.getUsuarioId())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Pedido pedido = new Pedido();
        pedido.setUsuario(usuario);
        pedido.setFecha(LocalDateTime.now());
        pedido.setEstado("CONFIRMADO");

        double totalCalculado = 0;

        for (PedidoDTO.ItemDTO item : datos.getItems()) {
            Producto producto = productoRepository.findById(item.getProductoId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            // Validar Stock 
            if (producto.getStock() < item.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para: " + producto.getNombre());
            }

            // Restar Stock
            producto.setStock(producto.getStock() - item.getCantidad());
            productoRepository.save(producto);

            // Crear Linea
            LineaPedido linea = new LineaPedido();
            linea.setCantidad(item.getCantidad());
            linea.setPrecioUnitario(producto.getPrecio());
            linea.setProducto(producto);
            linea.setPedido(pedido);
            
            pedido.getLineas().add(linea);
            totalCalculado += (producto.getPrecio() * item.getCantidad());
        }

        pedido.setTotal(totalCalculado);
        return pedidoRepository.save(pedido);
    }

    public java.util.List<Pedido> obtenerHistorial(Long usuarioId) {
        return pedidoRepository.findByUsuarioId(usuarioId);
    }
}