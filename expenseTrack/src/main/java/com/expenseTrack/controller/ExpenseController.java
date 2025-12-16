package com.expenseTrack.controller;

import com.expenseTrack.model.Expense;
import com.expenseTrack.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/expense")
public class ExpenseController {

    @Autowired
    ExpenseRepository expenseRepository;

    @PostMapping("/add")
    public String addExpense(@RequestBody Expense expense) {
        expenseRepository.save(expense);
        return "Expense Added Successfully";
    }

    @GetMapping("/all")
    public List<Expense> getAllExpenses() {
        return expenseRepository.findAll();
    }
    
    @GetMapping("/get/{id}")
    public Expense getExpense(@PathVariable Long id) {
        return expenseRepository.findById(id).orElse(null);
    }
    
    @PutMapping("/update")
    public String updateExpense(@RequestBody Expense expense) {
        expenseRepository.save(expense);
        return "Expense Updated Successfully";
    }
}