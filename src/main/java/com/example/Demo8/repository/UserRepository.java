package com.example.Demo8.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Demo8.entity.User;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
    List<User> findBySkillsContaining(String skill);
}