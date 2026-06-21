package com.unicore.controller;

import com.unicore.model.Department;
import com.unicore.service.DepartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/departments")
@RequiredArgsConstructor
public class DepartmentController {

    private final DepartmentService service;

    @GetMapping
    public List<Department> getAll() { return service.findAll(); }

    @GetMapping("/{code}")
    public Department getById(@PathVariable String code) { return service.findById(code); }

    @PostMapping
    public Department create(@RequestBody Department dept) { return service.save(dept); }

    @PutMapping("/{code}")
    public Department update(@PathVariable String code, @RequestBody Department dept) {
        return service.update(code, dept);
    }

    @DeleteMapping("/{code}")
    public ResponseEntity<Void> delete(@PathVariable String code) {
        service.delete(code);
        return ResponseEntity.noContent().build();
    }
}
