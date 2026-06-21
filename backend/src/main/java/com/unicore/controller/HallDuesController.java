package com.unicore.controller;

import com.unicore.model.HallDues;
import com.unicore.service.HallDuesService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/hall-dues")
@RequiredArgsConstructor
public class HallDuesController {

    private final HallDuesService service;

    @GetMapping
    public List<HallDues> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public HallDues getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public HallDues create(@RequestBody HallDues d) { return service.save(d); }

    @PutMapping("/{id}")
    public HallDues update(@PathVariable Long id, @RequestBody HallDues d) { return service.update(id, d); }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
