package com.unicore.repository;

import com.unicore.model.HallDues;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HallDuesRepository extends JpaRepository<HallDues, Long> {}
