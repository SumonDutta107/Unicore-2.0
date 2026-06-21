package com.unicore.controller;

import com.unicore.model.CourseRegistration;
import com.unicore.service.CourseRegistrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/course-registrations")
@RequiredArgsConstructor
public class CourseRegistrationController {

    private final CourseRegistrationService service;

    @GetMapping
    public List<CourseRegistration> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public CourseRegistration getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public CourseRegistration create(@RequestBody CourseRegistration r) { return service.save(r); }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
