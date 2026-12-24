
package org.example.student.repository;

import org.example.student.entity.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    // Find enrollments by student ID
    List<Enrollment> findByStudentId(Long studentId);

    // Find enrollments by course ID
    List<Enrollment> findByCourseId(Long courseId);

    // Custom JPQL query
    @Query("SELECT e FROM Enrollment e WHERE e.student.id = :studentId")
    List<Enrollment> findEnrollmentsByStudent(Long studentId);
}
