package com.unicore.controller;

import com.unicore.model.ClassSchedule;
import com.unicore.service.ClassScheduleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/class-schedules")
@RequiredArgsConstructor
public class ClassScheduleController {

    private final ClassScheduleService service;

    @GetMapping
    public List<ClassSchedule> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public ClassSchedule getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public ClassSchedule create(@RequestBody ClassSchedule s) { return service.save(s); }

    @PutMapping("/{id}")
    public ClassSchedule update(@PathVariable Long id, @RequestBody ClassSchedule s) {
        return service.update(id, s);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
