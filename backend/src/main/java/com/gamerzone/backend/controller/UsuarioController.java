package com.gamerzone.backend.controller;

import com.gamerzone.backend.model.Usuario;
import com.gamerzone.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // REGISTRO
    @PostMapping("/registro")
    public ResponseEntity<?> registrar(@RequestBody Usuario usuario) {
        if (usuarioRepository.findByEmail(usuario.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("El email ya está registrado.");
        }
        // Guardar usuario nuevo
        Usuario nuevo = usuarioRepository.save(usuario);
        return ResponseEntity.ok(nuevo);
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Usuario loginData) {
        Usuario usuario = usuarioRepository.findByEmail(loginData.getEmail())
                .orElse(null);

        if (usuario != null && usuario.getPassword().equals(loginData.getPassword())) {
            return ResponseEntity.ok(usuario); // Login exitoso
        } else {
            return ResponseEntity.status(401).body("Credenciales incorrectas.");
        }
    }
}