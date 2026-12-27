
package org.example.student.service;

import org.example.student.entity.Course;
import org.example.student.exception.ResourceNotFoundException;
import org.example.student.repository.CourseRepository;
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
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    private Course course;

    @BeforeEach
    void setUp() {
        course = new Course();
        course.setCourseName("Java Programming");
        course.setCourseCode("JAVA101");
        course.setCredits(4);
    }

    @Test
    void testSaveCourse() {
        when(courseRepository.save(course)).thenReturn(course);

        Course result = courseService.saveCourse(course);

        assertEquals("Java Programming", result.getCourseName());
        verify(courseRepository).save(course);
    }

    @Test
    void testGetAllCourses() {
        when(courseRepository.findAll()).thenReturn(List.of(course));

        List<Course> result = courseService.getAllCourses();

        assertEquals(1, result.size());
        assertEquals("Java Programming", result.get(0).getCourseName());
    }

    @Test
    void testGetCourseById() {
        when(courseRepository.findById(2L))
                .thenReturn(Optional.of(course));

        Course result = courseService.getCourseById(2L);

        assertEquals("Java Programming", result.getCourseName());
    }

    @Test
    void testGetCourseByIdNotFound() {
        when(courseRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class,
                () -> courseService.getCourseById(99L));
    }

    @Test
    void testUpdateCourse() {
        Course updatedCourse = new Course();
        updatedCourse.setCourseName("Advanced Java");
        updatedCourse.setCourseCode("JAVA102");
        updatedCourse.setCredits(5);

        when(courseRepository.findById(2L))
                .thenReturn(Optional.of(course));
        when(courseRepository.save(course)).thenReturn(course);

        Course result = courseService.updateCourse(2L, updatedCourse);

        assertEquals("Advanced Java", result.getCourseName());
        assertEquals("JAVA102", result.getCourseCode());
        assertEquals(5, result.getCredits());
    }

    @Test
    void testDeleteCourse() {
        when(courseRepository.findById(2L))
                .thenReturn(Optional.of(course));

        courseService.deleteCourse(2L);

        verify(courseRepository).delete(course);
    }

    @Test
    void testGetCoursesByName() {
        when(courseRepository.findByCourseName("Java Programming"))
                .thenReturn(List.of(course));

        List<Course> result =
                courseService.getCoursesByName("Java Programming");

        assertEquals(1, result.size());
        assertEquals("Java Programming", result.get(0).getCourseName());
    }
}
