package com.unicore.service;

import com.unicore.model.Department;
import com.unicore.repository.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository repo;

    public List<Department> findAll() { return repo.findAll(); }

    public Department findById(String code) {
        return repo.findById(code).orElseThrow(() -> new RuntimeException("Department not found: " + code));
    }

    public Department save(Department dept) { return repo.save(dept); }

    public Department update(String code, Department dept) {
        findById(code);
        dept.setDepartmentCode(code);
        return repo.save(dept);
    }

    public void delete(String code) { repo.deleteById(code); }
}
