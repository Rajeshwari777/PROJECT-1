package com.example.Demo8.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Demo8.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {}