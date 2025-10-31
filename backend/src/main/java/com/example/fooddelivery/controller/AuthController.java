package com.example.fooddelivery.controller;

import com.example.fooddelivery.model.AppUser;
import com.example.fooddelivery.repository.UserRepository;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.UUID;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository repo;
    public AuthController(UserRepository repo){ this.repo = repo; }

    @PostMapping("/signup")
    public AppUser signup(@RequestBody AppUser user){
        // naive: don't allow duplicate username
        repo.findByUsername(user.getUsername()).ifPresent(u -> { throw new RuntimeException("User exists"); });
        return repo.save(user);
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody AppUser credentials){
        return repo.findByUsername(credentials.getUsername())
            .filter(u -> u.getPassword().equals(credentials.getPassword()))
            .map(u -> Map.of("token", UUID.randomUUID().toString(), "username", u.getUsername()))
            .orElseThrow(() -> new RuntimeException("Invalid credentials"));
    }
}
