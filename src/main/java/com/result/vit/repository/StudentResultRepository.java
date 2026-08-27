package com.result.vit.repository;

import com.result.vit.entity.StudentResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentResultRepository extends JpaRepository<StudentResult, Long> {

    Optional<StudentResult> findByRegNo(String regNo);
}