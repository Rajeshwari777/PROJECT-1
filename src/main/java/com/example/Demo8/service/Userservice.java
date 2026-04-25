package com.example.Demo8.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.Demo8.entity.User;
import com.example.Demo8.repository.UserRepository;

import java.util.List;

@Service
public class Userservice {

    @Autowired
    private UserRepository repo;

    public User register(User user){
        return repo.save(user);
    }

    public User login(String email, String password){
        User u = repo.findByEmail(email);
        if(u!=null && u.getPassword().equals(password)){
            return u;
        }
        return null;
    }

    public List<User> search(String skill){
        return repo.findBySkillsContaining(skill);
    }
    public List<User> getAllUsers() {
    return repo.findAll();
}
}