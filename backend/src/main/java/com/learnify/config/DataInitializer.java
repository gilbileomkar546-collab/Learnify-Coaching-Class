
package com.learnify.config;

import java.math.BigDecimal;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.learnify.entity.Admission;
import com.learnify.entity.AdmissionStatus;
import com.learnify.entity.AppUser;
import com.learnify.entity.Batch;
import com.learnify.entity.Course;
import com.learnify.entity.Role;
import com.learnify.repository.AdmissionRepository;
import com.learnify.repository.BatchRepository;
import com.learnify.repository.CourseRepository;
import com.learnify.repository.UserRepository;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seed(
            UserRepository users,
            CourseRepository courses,
            BatchRepository batches,
            AdmissionRepository admissions,
            PasswordEncoder encoder
    ) {
        return args -> {

            // ================= ADMIN ACCOUNT =================

            configureAdmin(users, encoder);

            // ================= FACULTY ACCOUNT =================

            AppUser faculty = ensureUser(
                    users,
                    encoder,
                    "Learnify Faculty",
                    "faculty@learnify.demo",
                    "learnify123",
                    Role.FACULTY
            );

            // ================= STUDENT ACCOUNT =================

            ensureUser(
                    users,
                    encoder,
                    "Demo Student",
                    "student@learnify.demo",
                    "learnify123",
                    Role.STUDENT
            );

            // ================= COURSES =================

            if (courses.count() == 0) {

                Course c1 = course(
                        "Full Stack Development",
                        "Development",
                        6,
                        "18000",
                        30,
                        "React.js, Java Spring Boot and database fundamentals."
                );

                Course c2 = course(
                        "Python Programming",
                        "Programming",
                        3,
                        "8500",
                        25,
                        "Python fundamentals and practical programming."
                );

                Course c3 = course(
                        "Java Programming",
                        "Programming",
                        4,
                        "12000",
                        25,
                        "Core Java and object-oriented programming."
                );

                Course c4 = course(
                        "Web Development",
                        "Development",
                        3,
                        "9000",
                        25,
                        "HTML, CSS and JavaScript foundations."
                );

                courses.save(c1);
                courses.save(c2);
                courses.save(c3);
                courses.save(c4);
            }

            // ================= BATCHES =================

            if (batches.count() == 0) {

                for (Course c : courses.findAll()) {

                    Batch b = new Batch();

                    b.setName(
                            c.getName().startsWith("Full")
                                    ? "Morning A"
                                    : c.getName().startsWith("Python")
                                    ? "Evening B"
                                    : c.getName().startsWith("Java")
                                    ? "Weekend C"
                                    : "Afternoon D"
                    );

                    b.setCourse(c);
                    b.setFaculty(faculty);
                    b.setStartTime("09:00");
                    b.setEndTime("11:00");
                    b.setCapacity(25);

                    batches.save(b);
                }
            }

            // ================= DEMO ADMISSIONS =================

            if (admissions.count() == 0) {

                var allCourses = courses.findAll();
                var allBatches = batches.findAll();

                String[][] samples = {
                        {
                                "Aarav Sharma",
                                "aarav@learnify.demo",
                                "Full Stack Development",
                                "APPROVED",
                                "PAID"
                        },
                        {
                                "Diya Patil",
                                "diya@learnify.demo",
                                "Python Programming",
                                "PENDING",
                                "PARTIAL"
                        },
                        {
                                "Reyansh Kulkarni",
                                "reyansh@learnify.demo",
                                "Java Programming",
                                "APPROVED",
                                "PAID"
                        },
                        {
                                "Anaya Deshmukh",
                                "anaya@learnify.demo",
                                "Web Development",
                                "PENDING",
                                "PENDING"
                        }
                };

                for (String[] row : samples) {

                    AppUser student = ensureUser(
                            users,
                            encoder,
                            row[0],
                            row[1],
                            "learnify123",
                            Role.STUDENT
                    );

                    Course course = allCourses.stream()
                            .filter(c -> c.getName().equals(row[2]))
                            .findFirst()
                            .orElseThrow();

                    Batch batch = allBatches.stream()
                            .filter(b -> b.getCourse().getId()
                                    .equals(course.getId()))
                            .findFirst()
                            .orElseThrow();

                    Admission a = new Admission();

                    a.setStudent(student);
                    a.setCourse(course);
                    a.setBatch(batch);
                    a.setStatus(AdmissionStatus.valueOf(row[3]));
                    a.setFeeStatus(row[4]);

                    admissions.save(a);
                }
            }
        };
    }

    // ================= ADMIN CONFIGURATION =================

    private static void configureAdmin(
            UserRepository users,
            PasswordEncoder encoder
    ) {

        String email = System.getenv("LEARNIFY_ADMIN_EMAIL");
        String password = System.getenv("LEARNIFY_ADMIN_PASSWORD");

        // Keep existing Admin account unchanged
        // if credentials are not configured.
        if (email == null || email.isBlank()
                || password == null || password.isBlank()) {
            return;
        }

        email = email.trim().toLowerCase();

        if (password.length() < 12 || password.length() > 72) {
            throw new IllegalStateException(
                    "Admin password must contain 12 to 72 characters."
            );
        }

        var oldAdmin = users.findByEmailIgnoreCase(
                "admin@learnify.demo"
        );

        var newAdmin = users.findByEmailIgnoreCase(email);

        if (oldAdmin.isPresent()
                && newAdmin.isPresent()
                && !oldAdmin.get().getId()
                        .equals(newAdmin.get().getId())) {

            throw new IllegalStateException(
                    "The new Admin email is already registered."
            );
        }

        AppUser admin = oldAdmin.orElseGet(
                () -> newAdmin.orElseGet(AppUser::new)
        );

        admin.setFullName("Omkar Gilbile");
        admin.setEmail(email);
        admin.setPassword(encoder.encode(password));
        admin.setRole(Role.ADMIN);

        users.save(admin);

        System.out.println(
                "Learnify Admin account configured: " + email
        );
    }

    // ================= COMMON USER CREATION =================

    private static AppUser ensureUser(
            UserRepository repo,
            PasswordEncoder encoder,
            String name,
            String email,
            String password,
            Role role
    ) {

        return repo.findByEmailIgnoreCase(email)
                .orElseGet(() -> {

                    AppUser u = new AppUser();

                    u.setFullName(name);
                    u.setEmail(email);
                    u.setPassword(encoder.encode(password));
                    u.setRole(role);

                    return repo.save(u);
                });
    }

    // ================= COURSE CREATION =================

    private static Course course(
            String name,
            String category,
            int months,
            String fees,
            int seats,
            String description
    ) {

        Course c = new Course();

        c.setName(name);
        c.setCategory(category);
        c.setDurationMonths(months);
        c.setFees(new BigDecimal(fees));
        c.setTotalSeats(seats);
        c.setDescription(description);

        return c;
    }
}
