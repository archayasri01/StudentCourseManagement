
package org.example.student.service;

import org.example.student.entity.Course;
import org.example.student.entity.Enrollment;
import org.example.student.entity.Student;
import org.example.student.exception.ResourceNotFoundException;
import org.example.student.repository.CourseRepository;
import org.example.student.repository.EnrollmentRepository;
import org.example.student.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EnrollmentServiceTest {

    @Mock
    private EnrollmentRepository enrollmentRepository;

    @Mock
    private StudentRepository studentRepository;

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private EnrollmentService enrollmentService;

    private Student student;
    private Course course;
    private Enrollment enrollment;

    @BeforeEach
    void setUp() {
        student = new Student();
        student.setName("Arun Kumar");
        student.setEmail("arun@gmail.com");
        student.setDepartment("ECE");
        student.setYear(3);

        course = new Course();
        course.setCourseName("Java Programming");
        course.setCourseCode("JAVA101");
        course.setCredits(4);

        enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setCourse(course);
    }

    @Test
    void testEnrollStudent() {
        when(studentRepository.findById(2L))
                .thenReturn(Optional.of(student));

        when(courseRepository.findById(2L))
                .thenReturn(Optional.of(course));

        when(enrollmentRepository.save(any(Enrollment.class)))
                .thenReturn(enrollment);

        Enrollment result = enrollmentService.enrollStudent(2L, 2L);

        assertEquals(student, result.getStudent());
        assertEquals(course, result.getCourse());

        verify(enrollmentRepository).save(any(Enrollment.class));
    }

    @Test
    void testEnrollStudentStudentNotFound() {
        when(studentRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class,
                () -> enrollmentService.enrollStudent(99L, 2L));

        verifyNoInteractions(courseRepository, enrollmentRepository);
    }

    @Test
    void testEnrollStudentCourseNotFound() {
        when(studentRepository.findById(2L))
                .thenReturn(Optional.of(student));

        when(courseRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class,
                () -> enrollmentService.enrollStudent(2L, 99L));

        verifyNoInteractions(enrollmentRepository);
    }

    @Test
    void testGetAllEnrollments() {
        when(enrollmentRepository.findAll())
                .thenReturn(List.of(enrollment));

        List<Enrollment> result =
                enrollmentService.getAllEnrollments();

        assertEquals(1, result.size());
    }

    @Test
    void testGetEnrollmentsByStudent() {
        when(enrollmentRepository.findByStudentId(2L))
                .thenReturn(List.of(enrollment));

        List<Enrollment> result =
                enrollmentService.getEnrollmentsByStudent(2L);

        assertEquals(1, result.size());
        assertEquals(student, result.get(0).getStudent());
    }

    @Test
    void testGetEnrollmentsByCourse() {
        when(enrollmentRepository.findByCourseId(2L))
                .thenReturn(List.of(enrollment));

        List<Enrollment> result =
                enrollmentService.getEnrollmentsByCourse(2L);

        assertEquals(1, result.size());
        assertEquals(course, result.get(0).getCourse());
    }

    @Test
    void testDeleteEnrollment() {
        when(enrollmentRepository.findById(3L))
                .thenReturn(Optional.of(enrollment));

        enrollmentService.deleteEnrollment(3L);

        verify(enrollmentRepository).delete(enrollment);
    }

    @Test
    void testDeleteEnrollmentNotFound() {
        when(enrollmentRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class,
                () -> enrollmentService.deleteEnrollment(99L));

        verify(enrollmentRepository, never()).delete(any());
    }
}
