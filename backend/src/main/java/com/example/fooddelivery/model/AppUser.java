package com.example.fooddelivery.model;

import jakarta.persistence.*;

@Entity
public class AppUser {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String password; // plaintext for demo ONLY - do not do in production

    public AppUser() {}
    public AppUser(String username, String password){ this.username = username; this.password = password; }
    public Long getId(){ return id; }
    public String getUsername(){ return username; }
    public String getPassword(){ return password; }
    public void setUsername(String u){ this.username = u; }
    public void setPassword(String p){ this.password = p; }
}
