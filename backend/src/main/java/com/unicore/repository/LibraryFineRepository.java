package com.unicore.repository;

import com.unicore.model.LibraryFine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LibraryFineRepository extends JpaRepository<LibraryFine, Long> {}
