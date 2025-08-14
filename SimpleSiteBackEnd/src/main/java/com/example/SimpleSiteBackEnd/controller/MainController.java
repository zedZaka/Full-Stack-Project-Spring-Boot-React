package com.example.SimpleSiteBackEnd.controller;

import com.example.SimpleSiteBackEnd.entity.Person;
import com.example.SimpleSiteBackEnd.service.PersonService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class MainController {

    private final PersonService personService;

    public MainController(PersonService personService) {
        this.personService = personService;
    }

    // POST /api/login?email=...&password=...
    @PostMapping("/login")
    public Person login(@RequestParam String email, @RequestParam String password) {
        return personService.login(email, password)
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
    }
}
