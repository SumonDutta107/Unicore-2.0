package com.unicore.repository;

import com.unicore.model.ExamRoutine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ExamRoutineRepository extends JpaRepository<ExamRoutine, Long> {}
