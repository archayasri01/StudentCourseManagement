
package org.example.student.service;

import org.example.student.entity.Student;
import org.example.student.exception.ResourceNotFoundException;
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
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    private Student student;

    @BeforeEach
    void setUp() {
        student = new Student();
        student.setName("Arun Kumar");
        student.setEmail("arun@gmail.com");
        student.setDepartment("ECE");
        student.setYear(3);
    }

    @Test
    void testSaveStudent() {
        when(studentRepository.save(student)).thenReturn(student);

        Student result = studentService.saveStudent(student);

        assertEquals("Arun Kumar", result.getName());
        verify(studentRepository).save(student);
    }

    @Test
    void testGetAllStudents() {
        when(studentRepository.findAll()).thenReturn(List.of(student));

        List<Student> result = studentService.getAllStudents();

        assertEquals(1, result.size());
        assertEquals("Arun Kumar", result.get(0).getName());
    }

    @Test
    void testGetStudentById() {
        when(studentRepository.findById(2L))
                .thenReturn(Optional.of(student));

        Student result = studentService.getStudentById(2L);

        assertEquals("Arun Kumar", result.getName());
    }

    @Test
    void testGetStudentByIdNotFound() {
        when(studentRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class,
                () -> studentService.getStudentById(99L));
    }

    @Test
    void testUpdateStudent() {
        Student updatedStudent = new Student();
        updatedStudent.setName("Arun Updated");
        updatedStudent.setEmail("updated@gmail.com");
        updatedStudent.setDepartment("CSE");
        updatedStudent.setYear(4);

        when(studentRepository.findById(2L))
                .thenReturn(Optional.of(student));
        when(studentRepository.save(student)).thenReturn(student);

        Student result = studentService.updateStudent(2L, updatedStudent);

        assertEquals("Arun Updated", result.getName());
        assertEquals("updated@gmail.com", result.getEmail());
        assertEquals("CSE", result.getDepartment());
        assertEquals(4, result.getYear());
    }

    @Test
    void testDeleteStudent() {
        when(studentRepository.findById(2L))
                .thenReturn(Optional.of(student));

        studentService.deleteStudent(2L);

        verify(studentRepository).delete(student);
    }
}

