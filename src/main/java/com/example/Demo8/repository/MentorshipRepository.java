package com.example.Demo8.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Demo8.entity.MentorshipRequest;

public interface MentorshipRepository extends JpaRepository<MentorshipRequest, Long> {}