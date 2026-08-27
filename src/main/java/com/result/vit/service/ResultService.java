package com.result.vit.service;

import com.result.vit.entity.StudentResult;
import com.result.vit.repository.StudentResultRepository;
import org.springframework.stereotype.Service;

@Service
public class ResultService {

    private final StudentResultRepository repository;

    public ResultService(StudentResultRepository repository) {
        this.repository = repository;
    }

    public StudentResult calculateResult(StudentResult student) {

        double final1 = student.getMse1() * 0.30
                + student.getEse1() * 0.70;

        double final2 = student.getMse2() * 0.30
                + student.getEse2() * 0.70;

        double final3 = student.getMse3() * 0.30
                + student.getEse3() * 0.70;

        double final4 = student.getMse4() * 0.30
                + student.getEse4() * 0.70;

        double total = final1 + final2 + final3 + final4;

        double percentage = total / 4;

        student.setTotal(total);
        student.setPercentage(percentage);

        if (percentage >= 90) {
            student.setGrade("A+");
        } else if (percentage >= 80) {
            student.setGrade("A");
        } else if (percentage >= 70) {
            student.setGrade("B");
        } else if (percentage >= 60) {
            student.setGrade("C");
        } else if (percentage >= 50) {
            student.setGrade("D");
        } else {
            student.setGrade("F");
        }

        if (final1 >= 40 &&
            final2 >= 40 &&
            final3 >= 40 &&
            final4 >= 40) {
            student.setResult("PASS");
        } else {
            student.setResult("FAIL");
        }

        return repository.save(student);
    }

    public StudentResult getResult(String regNo) {
        return repository.findByRegNo(regNo).orElse(null);
    }
}