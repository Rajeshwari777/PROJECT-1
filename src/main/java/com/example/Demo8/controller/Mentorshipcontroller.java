package com.example.Demo8.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.Demo8.entity.MentorshipRequest;
import com.example.Demo8.service.Mentorshipservice;

@RestController
@RequestMapping("/api/mentor")
@CrossOrigin("*")
public class Mentorshipcontroller {

    @Autowired
    private Mentorshipservice service;

    @PostMapping("/send")
    public MentorshipRequest send(@RequestBody MentorshipRequest req){
        return service.sendRequest(req);
    }

    @PutMapping("/accept/{id}")
    public MentorshipRequest accept(@PathVariable Long id){
        return service.accept(id);
    }
}