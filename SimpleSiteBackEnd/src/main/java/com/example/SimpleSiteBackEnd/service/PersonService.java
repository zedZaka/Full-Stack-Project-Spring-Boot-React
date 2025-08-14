package com.example.SimpleSiteBackEnd.service;

import com.example.SimpleSiteBackEnd.entity.Person;
import com.example.SimpleSiteBackEnd.repository.PersonRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class PersonService {
    private final PersonRepository personRepository;

    public PersonService(PersonRepository personRepository) {
        this.personRepository = personRepository;
    }

    public Optional<Person> login(String email, String password) {
        return personRepository.findByEmailAndPassword(email, password);
    }
}
