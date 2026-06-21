package com.unicore.controller;

import com.unicore.model.Course;
import com.unicore.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService service;

    @GetMapping
    public List<Course> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public Course getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public Course create(@RequestBody Course c) { return service.save(c); }

    @PutMapping("/{id}")
    public Course update(@PathVariable Long id, @RequestBody Course c) {
        return service.update(id, c);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
