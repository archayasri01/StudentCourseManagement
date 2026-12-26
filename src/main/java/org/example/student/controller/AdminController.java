
package org.example.student.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @GetMapping("/dashboard")
    public String adminDashboard() {
        return "Welcome Admin! You have access to the admin dashboard.";
    }

    @GetMapping("/test")
    public String testAdmin() {
        return "ADMIN ACCESS GRANTED";
    }
}
