package com.unicore.service;

import com.unicore.model.Student;
import com.unicore.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository repo;

    public List<Student> findAll() { return repo.findAll(); }

    public Student findById(String id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Student not found: " + id));
    }

    public Student save(Student s) { return repo.save(s); }

    public Student update(String id, Student s) {
        findById(id);
        s.setStudentId(id);
        return repo.save(s);
    }

    public void delete(String id) { repo.deleteById(id); }
}
