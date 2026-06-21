package com.unicore.controller;

import com.unicore.model.Hall;
import com.unicore.service.HallService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/halls")
@RequiredArgsConstructor
public class HallController {

    private final HallService service;

    @GetMapping
    public List<Hall> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public Hall getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public Hall create(@RequestBody Hall h) { return service.save(h); }

    @PutMapping("/{id}")
    public Hall update(@PathVariable Long id, @RequestBody Hall h) { return service.update(id, h); }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
