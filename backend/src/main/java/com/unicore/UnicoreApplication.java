package com.unicore;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class UnicoreApplication {
    public static void main(String[] args) {
        SpringApplication.run(UnicoreApplication.class, args);
    }
}
