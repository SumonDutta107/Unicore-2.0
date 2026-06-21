package com.unicore.controller;

import com.unicore.model.ExamRoutine;
import com.unicore.service.ExamRoutineService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/exam-routines")
@RequiredArgsConstructor
public class ExamRoutineController {

    private final ExamRoutineService service;

    @GetMapping
    public List<ExamRoutine> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public ExamRoutine getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public ExamRoutine create(@RequestBody ExamRoutine e) { return service.save(e); }

    @PutMapping("/{id}")
    public ExamRoutine update(@PathVariable Long id, @RequestBody ExamRoutine e) {
        return service.update(id, e);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
