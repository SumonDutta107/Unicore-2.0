package com.unicore.service;

import com.unicore.model.LibraryFine;
import com.unicore.repository.LibraryFineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LibraryFineService {

    private final LibraryFineRepository repo;

    public List<LibraryFine> findAll() { return repo.findAll(); }

    public LibraryFine findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("LibraryFine not found: " + id));
    }

    public LibraryFine save(LibraryFine f) { return repo.save(f); }

    public LibraryFine markPaid(Long id) {
        LibraryFine f = findById(id);
        f.setStatus(LibraryFine.FineStatus.PAID);
        f.setSubmissionDate(LocalDate.now());
        return repo.save(f);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
