package com.example.Demo8.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.Demo8.entity.User;
import com.example.Demo8.service.Userservice;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class Usercontroller {

    @Autowired
    private Userservice service;

    @PostMapping("/register")
    public User register(@RequestBody User u){
        return service.register(u);
    }

    @PostMapping("/login")
    public User login(@RequestBody User u){
        return service.login(u.getEmail(), u.getPassword());
    }

    @GetMapping("/search")
    public List<User> search(@RequestParam String skill){
        return service.search(skill);
    }
    @GetMapping("/all")
    public List<User> getAllUsers() {
    return service.getAllUsers();
}
}