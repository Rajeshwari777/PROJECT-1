package com.example.Demo8.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.Demo8.entity.post;
import com.example.Demo8.repository.postRepository;

import java.util.List;

@Service
public class postservice {

    @Autowired
    private postRepository repo;

    public post create(post p){
        return repo.save(p);
    }

    public List<post> getAll(){
        return repo.findAll();
    }
}