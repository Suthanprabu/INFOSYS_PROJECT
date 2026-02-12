package com.wellnesshub.backend.repository;
import com.wellnesshub.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {

}
