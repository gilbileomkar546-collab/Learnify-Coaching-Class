package com.learnify.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.learnify.dto.Requests.TaskRequest;
import com.learnify.dto.Views.TaskView;
import com.learnify.entity.AdmissionStatus;
import com.learnify.entity.AppUser;
import com.learnify.entity.Batch;
import com.learnify.entity.Role;
import com.learnify.entity.Task;
import com.learnify.entity.TaskAssignment;
import com.learnify.exception.ApiException;
import com.learnify.repository.AdmissionRepository;
import com.learnify.repository.BatchRepository;
import com.learnify.repository.TaskAssignmentRepository;
import com.learnify.repository.TaskRepository;
import com.learnify.repository.UserRepository;

@Service
public class TaskService {

    private final TaskRepository tasks;
    private final TaskAssignmentRepository assignments;
    private final AdmissionRepository admissions;
    private final UserRepository users;
    private final BatchRepository batches;

    public TaskService(
            TaskRepository tasks,
            TaskAssignmentRepository assignments,
            AdmissionRepository admissions,
            UserRepository users,
            BatchRepository batches) {

        this.tasks = tasks;
        this.assignments = assignments;
        this.admissions = admissions;
        this.users = users;
        this.batches = batches;
    }

    // CREATE TASK FOR INDIVIDUAL STUDENT OR BATCH
    @Transactional
    public List<TaskView> createTask(String email, TaskRequest request) {

        AppUser admin = getUser(email);

        if (admin.getRole() != Role.ADMIN) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Only admin can assign tasks."
            );
        }

        boolean individual = request.studentId() != null;
        boolean batchWise = request.batchId() != null;

        if (individual == batchWise) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Select either one student or one batch."
            );
        }

        Task task = new Task();

        task.setTitle(request.title());
        task.setDescription(request.description());
        task.setDueDate(request.dueDate());
        task.setCreatedBy(admin);

        Batch batch = null;

        // BATCH-WISE ASSIGNMENT
        if (batchWise) {

            batch = batches.findById(request.batchId())
                    .orElseThrow(() -> new ApiException(
                            HttpStatus.NOT_FOUND,
                            "Batch not found."
                    ));

            if (!batch.isActive()) {
                throw new ApiException(
                        HttpStatus.BAD_REQUEST,
                        "Cannot assign tasks to an inactive batch."
                );
            }

            task.setBatch(batch);
        }

        task = tasks.save(task);

        // INDIVIDUAL STUDENT ASSIGNMENT
        if (individual) {

            AppUser student = users.findById(request.studentId())
                    .orElseThrow(() -> new ApiException(
                            HttpStatus.NOT_FOUND,
                            "Student not found."
                    ));

            if (student.getRole() != Role.STUDENT) {
                throw new ApiException(
                        HttpStatus.BAD_REQUEST,
                        "Selected user is not a student."
                );
            }

            if (!admissions.existsByStudentId(request.studentId())) {
                throw new ApiException(
                        HttpStatus.BAD_REQUEST,
                        "Student does not have an admission."
                );
            }

            return List.of(createAssignment(task, student));
        }

        // FIND UNIQUE APPROVED STUDENTS IN BATCH
        List<AppUser> approvedStudents =
                admissions.findDistinctStudentsByBatchIdAndStatus(
                        batch.getId(),
                        AdmissionStatus.APPROVED
                );

        if (approvedStudents.isEmpty()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "No approved students found in this batch."
            );
        }

        // CREATE ONE ASSIGNMENT FOR EACH APPROVED STUDENT
        final Task savedTask = task;

        return approvedStudents.stream()
                .map(student -> createAssignment(savedTask, student))
                .toList();

    } // IMPORTANT: CLOSE createTask() METHOD HERE


    // CREATE TASK ASSIGNMENT
    private TaskView createAssignment(
            Task assignedTask,
            AppUser student) {

        if (assignments.existsByTaskIdAndStudentId(
                assignedTask.getId(),
                student.getId())) {

            throw new ApiException(
                    HttpStatus.CONFLICT,
                    "Task is already assigned to this student."
            );
        }

        TaskAssignment assignment = new TaskAssignment();

        assignment.setTask(assignedTask);
        assignment.setStudent(student);

        TaskAssignment savedAssignment =
                assignments.save(assignment);

        return view(savedAssignment);
    }


    // ADMIN: VIEW ALL TASK ASSIGNMENTS
    @Transactional(readOnly = true)
    public List<TaskView> allTasks(String email) {

        AppUser user = getUser(email);

        if (user.getRole() != Role.ADMIN) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Only admin can view all assigned tasks."
            );
        }

        return assignments.findAll()
                .stream()
                .map(this::view)
                .toList();
    }


    // STUDENT: VIEW OWN TASKS
    @Transactional(readOnly = true)
    public List<TaskView> myTasks(String email) {

        AppUser student = getUser(email);

        if (student.getRole() != Role.STUDENT) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Only students can view their tasks."
            );
        }

        return assignments
                .findByStudentIdOrderByAssignedAtDesc(student.getId())
                .stream()
                .map(this::view)
                .toList();
    }


    // STUDENT: UPDATE OWN TASK STATUS
    @Transactional
    public TaskView updateStatus(
            String email,
            Long assignmentId,
            String status) {

        AppUser student = getUser(email);

        if (student.getRole() != Role.STUDENT) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Only students can update task status."
            );
        }

        if (!"IN_PROGRESS".equals(status)
                && !"COMPLETED".equals(status)) {

            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid task status."
            );
        }

        TaskAssignment assignment =
                assignments.findById(assignmentId)
                        .orElseThrow(() -> new ApiException(
                                HttpStatus.NOT_FOUND,
                                "Task assignment not found."
                        ));

        if (!assignment.getStudent().getId()
                .equals(student.getId())) {

            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "You cannot update another student's task."
            );
        }

        assignment.setStatus(status);

        if ("COMPLETED".equals(status)) {
            assignment.setCompletedAt(LocalDateTime.now());
        } else {
            assignment.setCompletedAt(null);
        }

        return view(assignments.save(assignment));
    }


    // FIND USER BY EMAIL
    private AppUser getUser(String email) {

        return users.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "User not found."
                ));
    }


    // CONVERT ASSIGNMENT TO RESPONSE
    private TaskView view(TaskAssignment assignment) {

        Task task = assignment.getTask();
        AppUser student = assignment.getStudent();
        Batch batch = task.getBatch();

        return new TaskView(
                assignment.getId(),
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getDueDate(),
                student.getId(),
                student.getFullName(),
                batch == null ? null : batch.getId(),
                batch == null ? null : batch.getName(),
                assignment.getStatus(),
                assignment.getAssignedAt(),
                assignment.getCompletedAt()
        );
    }
}