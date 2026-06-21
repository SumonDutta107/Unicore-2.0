package com.unicore.service;

import com.unicore.model.ExamRoutine;
import com.unicore.repository.ExamRoutineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExamRoutineService {

    private final ExamRoutineRepository repo;

    public List<ExamRoutine> findAll() { return repo.findAll(); }

    public ExamRoutine findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("ExamRoutine not found: " + id));
    }

    public ExamRoutine save(ExamRoutine e) { return repo.save(e); }

    public ExamRoutine update(Long id, ExamRoutine e) {
        findById(id);
        e.setExamId(id);
        return repo.save(e);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
