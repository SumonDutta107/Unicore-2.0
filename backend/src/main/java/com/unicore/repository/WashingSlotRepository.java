package com.unicore.repository;

import com.unicore.model.WashingSlot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WashingSlotRepository extends JpaRepository<WashingSlot, Long> {}
