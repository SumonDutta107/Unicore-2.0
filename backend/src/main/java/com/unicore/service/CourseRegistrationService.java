package com.unicore.service;

import com.unicore.model.CourseRegistration;
import com.unicore.repository.CourseRegistrationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseRegistrationService {

    private final CourseRegistrationRepository repo;

    public List<CourseRegistration> findAll() { return repo.findAll(); }

    public CourseRegistration findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("CourseRegistration not found: " + id));
    }

    public CourseRegistration save(CourseRegistration r) { return repo.save(r); }

    public void delete(Long id) { repo.deleteById(id); }
}
