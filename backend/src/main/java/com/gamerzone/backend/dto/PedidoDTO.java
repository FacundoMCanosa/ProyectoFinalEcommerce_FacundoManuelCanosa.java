package com.gamerzone.backend.dto; 

import lombok.Data;
import java.util.List;

@Data
public class PedidoDTO {
    private Long usuarioId;
    private List<ItemDTO> items;

    @Data
    public static class ItemDTO {
        private Long productoId;
        private Integer cantidad;
    }
}