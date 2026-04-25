package com.example.Demo8.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.Demo8.entity.post;
import com.example.Demo8.service.postservice;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin("*")
public class postcontroller {

    @Autowired
    private postservice service;

    @PostMapping("/create")
    public post create(@RequestBody post p){
        return service.create(p);
    }

    @GetMapping("/all")
    public List<post> getAll(){
        return service.getAll();
    }
}