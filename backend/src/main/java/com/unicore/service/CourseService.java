package com.unicore.service;

import com.unicore.model.Course;
import com.unicore.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository repo;

    public List<Course> findAll() { return repo.findAll(); }

    public Course findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Course not found: " + id));
    }

    public Course save(Course c) { return repo.save(c); }

    public Course update(Long id, Course c) {
        findById(id);
        c.setCourseId(id);
        return repo.save(c);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
