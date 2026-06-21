package com.unicore.controller;

import com.unicore.model.LibraryFine;
import com.unicore.service.LibraryFineService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/library-fines")
@RequiredArgsConstructor
public class LibraryFineController {

    private final LibraryFineService service;

    @GetMapping
    public List<LibraryFine> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public LibraryFine getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public LibraryFine create(@RequestBody LibraryFine f) { return service.save(f); }

    @PatchMapping("/{id}/pay")
    public LibraryFine pay(@PathVariable Long id) { return service.markPaid(id); }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
