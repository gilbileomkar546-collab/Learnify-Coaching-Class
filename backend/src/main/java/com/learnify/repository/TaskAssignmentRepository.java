
package com.learnify.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.learnify.entity.TaskAssignment;

public interface TaskAssignmentRepository
        extends JpaRepository<TaskAssignment, Long> {

    List<TaskAssignment> findByStudentIdOrderByAssignedAtDesc(Long studentId);

    boolean existsByTaskIdAndStudentId(Long taskId, Long studentId);
}
