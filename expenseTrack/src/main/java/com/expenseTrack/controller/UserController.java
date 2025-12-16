package com.expenseTrack.controller;

import com.expenseTrack.model.User;
import com.expenseTrack.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
public class UserController {
    
    @Autowired
    UserRepository userRepository;
    
    
    @PostMapping("/register")
    public String register(@RequestBody User user) {
        
     
        User existingUser = userRepository.findByEmail(user.getEmail());
        
        if (existingUser != null) {
            return "Email already exists";
        }
        
        
        userRepository.save(user);
        return "Registration Success";
    }
    
   
    @PostMapping("/login")
    public String login(@RequestBody User user) {
        
   
        User foundUser = userRepository.findByEmail(user.getEmail());
        
        
        if (foundUser == null) {
            return "User not found";
        }
        
        // Check if password matches
        if (foundUser.getPassword().equals(user.getPassword())) {
            return "Login Success";
        } else {
            return "Wrong Password";
        }
    }
}