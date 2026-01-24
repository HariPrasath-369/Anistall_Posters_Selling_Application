package com.example.backendproject.controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/hari")
public class HealthController {

    @GetMapping("/pin")
    public String ping() {
        return "UP";
    }
}