package com.unicore.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "vending_machine")
@Data
public class VendingMachine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "vending_id")
    private Long vendingId;

    @Column(nullable = false, length = 150)
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MachineStatus status = MachineStatus.ACTIVE;

    @Column(name = "machine_type", nullable = false, length = 50)
    private String machineType;

    public enum MachineStatus {
        ACTIVE, INACTIVE
    }
}
