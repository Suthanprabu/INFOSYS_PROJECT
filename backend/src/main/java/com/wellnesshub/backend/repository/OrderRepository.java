package com.wellnesshub.backend.repository;

import com.wellnesshub.backend.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {

}
