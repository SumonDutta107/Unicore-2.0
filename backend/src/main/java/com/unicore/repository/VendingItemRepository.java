package com.unicore.repository;

import com.unicore.model.VendingItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VendingItemRepository extends JpaRepository<VendingItem, Long> {}
