package com.example.Demo8.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Demo8.entity.post;

public interface postRepository extends JpaRepository<post, Long> {}