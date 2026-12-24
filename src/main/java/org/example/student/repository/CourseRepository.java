
package org.example.student.repository;

import org.example.student.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    // Find course by course name
    List<Course> findByCourseName(String courseName);

    // Find course by course code
    Course findByCourseCode(String courseCode);

    // Custom JPQL query
    @Query("SELECT c FROM Course c WHERE c.credits >= :credits")
    List<Course> findCoursesByCredits(int credits);
}
