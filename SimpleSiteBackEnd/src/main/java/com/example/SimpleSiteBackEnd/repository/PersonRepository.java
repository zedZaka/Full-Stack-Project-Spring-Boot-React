package com.example.SimpleSiteBackEnd.repository;

import com.example.SimpleSiteBackEnd.entity.Person;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PersonRepository extends JpaRepository<Person, Long> {
    Optional<Person> findByEmailAndPassword(String email, String password);
}
