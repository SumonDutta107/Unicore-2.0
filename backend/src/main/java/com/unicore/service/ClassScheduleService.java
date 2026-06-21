package com.unicore.service;

import com.unicore.model.ClassSchedule;
import com.unicore.repository.ClassScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ClassScheduleService {

    private final ClassScheduleRepository repo;

    public List<ClassSchedule> findAll() { return repo.findAll(); }

    public ClassSchedule findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("ClassSchedule not found: " + id));
    }

    public ClassSchedule save(ClassSchedule s) { return repo.save(s); }

    public ClassSchedule update(Long id, ClassSchedule s) {
        findById(id);
        s.setClassScheduleId(id);
        return repo.save(s);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
