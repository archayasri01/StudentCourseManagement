
package org.example.student.repository;

import org.example.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Find students by department
    List<Student> findByDepartment(String department);

    // Find students by name
    List<Student> findByName(String name);

    // Custom JPQL query
    @Query("SELECT s FROM Student s WHERE s.year = :year")
    List<Student> findStudentsByYear(int year);
}
