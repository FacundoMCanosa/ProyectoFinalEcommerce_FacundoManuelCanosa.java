package com.gamerzone.backend.controller;

import com.gamerzone.backend.dto.PedidoDTO;
import com.gamerzone.backend.model.Pedido;
import com.gamerzone.backend.service.PedidoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    // Crear un pedido (POST)
    @PostMapping
    public Pedido realizarPedido(@RequestBody PedidoDTO pedidoDTO) {
        return pedidoService.crearPedido(pedidoDTO);
    }

    // Ver historial (GET)
    @GetMapping("/{usuarioId}")
    public List<Pedido> historial(@PathVariable Long usuarioId) {
        return pedidoService.obtenerHistorial(usuarioId);
    }
}