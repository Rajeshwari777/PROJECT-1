package com.example.Demo8.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.Demo8.entity.MentorshipRequest;
import com.example.Demo8.repository.MentorshipRepository;

@Service
public class Mentorshipservice {

    @Autowired
    private MentorshipRepository repo;

    public MentorshipRequest sendRequest(MentorshipRequest req){
        req.setStatus("PENDING");
        return repo.save(req);
    }

    public MentorshipRequest accept(Long id){
        MentorshipRequest req = repo.findById(id).get();
        req.setStatus("ACCEPTED");
        return repo.save(req);
    }
}