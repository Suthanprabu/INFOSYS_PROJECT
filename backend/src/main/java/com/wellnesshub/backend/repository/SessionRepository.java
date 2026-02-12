package com.wellnesshub.backend.repository;
import com.wellnesshub.backend.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SessionRepository extends JpaRepository<Session, Long> {

}