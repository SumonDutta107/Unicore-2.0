package com.unicore.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "hall_dues")
@Data
public class HallDues {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "due_id")
    private Long dueId;

    @Enumerated(EnumType.STRING)
    @Column(name = "due_type", nullable = false)
    private DueType dueType;

    @Column(nullable = false, length = 20)
    private String session;

    @Column(nullable = false, length = 20)
    private String month;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;

    @Column(nullable = false)
    private LocalDate deadline;

    @Column(name = "submission_date")
    private LocalDate submissionDate;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "hall_id", nullable = false)
    private Hall hall;

    public enum DueType {
        HALL_FEE, DINING_FEE
    }
}
