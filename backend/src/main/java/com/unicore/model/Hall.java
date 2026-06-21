package com.unicore.model;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;

@Entity
@Table(name = "hall")
@Data
public class Hall {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "hall_id")
    private Long hallId;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false)
    private Integer capacity;

    @OneToMany(mappedBy = "hall", cascade = CascadeType.ALL)
    private List<Student> students;

    @OneToMany(mappedBy = "hall", cascade = CascadeType.ALL)
    private List<HallDues> hallDues;

    @OneToMany(mappedBy = "hall", cascade = CascadeType.ALL)
    private List<WashingMachine> washingMachines;
}
