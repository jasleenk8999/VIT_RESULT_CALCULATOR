package com.result.vit.controller;

import com.result.vit.entity.StudentResult;
import com.result.vit.service.ResultService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/results")
@CrossOrigin
public class ResultController {

    private final ResultService resultService;

    public ResultController(ResultService resultService) {
        this.resultService = resultService;
    }

    @PostMapping
    public StudentResult calculateResult(
            @RequestBody StudentResult student) {

        return resultService.calculateResult(student);
    }

    @GetMapping("/{regNo}")
    public StudentResult getResult(
            @PathVariable String regNo) {

        return resultService.getResult(regNo);
    }
}