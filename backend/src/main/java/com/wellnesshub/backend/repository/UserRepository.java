package com.wellnesshub.backend.repository;
import com.wellnesshub.backend.entity.users;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<users, Long> {

}
