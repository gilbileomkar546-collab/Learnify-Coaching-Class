
package com.learnify.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.learnify.security.JwtAuthenticationFilter;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;

@OpenAPIDefinition(
    security = @SecurityRequirement(name = "bearerAuth")
)
@SecurityScheme(
    name = "bearerAuth",
    type = SecuritySchemeType.HTTP,
    scheme = "bearer",
    bearerFormat = "JWT"
)
@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            JwtAuthenticationFilter jwt
    ) throws Exception {

        return http
            .csrf(csrf -> csrf.disable())
            .cors(Customizer.withDefaults())

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authorizeHttpRequests(auth -> auth

                // PUBLIC ENDPOINTS
                .requestMatchers(
                    "/api/auth/**",
                    "/swagger-ui/**",
                    "/swagger-ui.html",
                    "/v3/api-docs/**",
                    "/error"
                ).permitAll()

                // TASK MANAGEMENT: ADMIN ONLY
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/tasks"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/tasks"
                ).hasRole("ADMIN")

                // STUDENT: VIEW OWN TASKS
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/tasks/my"
                ).hasRole("STUDENT")

                // STUDENT: UPDATE OWN TASK STATUS
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/tasks/assignments/*/status"
                ).hasRole("STUDENT")

                // FACULTY LIST: ADMIN ONLY
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/batches/faculty"
                ).hasRole("ADMIN")

                // PUBLIC COURSE AND BATCH LISTING
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/courses",
                    "/api/batches"
                ).permitAll()

                // ADMIN: CREATE COURSES, BATCHES AND FEES
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/courses",
                    "/api/batches",
                    "/api/fees",
                    "/api/fees/**"
                ).hasRole("ADMIN")

                // ADMIN: UPDATE COURSES AND BATCHES
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/courses/**",
                    "/api/batches/**"
                ).hasRole("ADMIN")

                // ADMIN: DELETE COURSES AND BATCHES
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/courses/**",
                    "/api/batches/**"
                ).hasRole("ADMIN")

                // ADMIN ONLY: FACULTY MANAGEMENT
                .requestMatchers("/api/faculty/**")
                .hasRole("ADMIN")

                // ADMIN DASHBOARD
                .requestMatchers("/api/dashboard/**")
                .hasRole("ADMIN")

                // ADMIN ONLY: REPORTS
                .requestMatchers("/api/reports/**")
                .hasRole("ADMIN")

                // ADMIN: MANAGE ADMISSIONS
                .requestMatchers(
                    "/api/admissions/*/approve",
                    "/api/admissions/*/reject",
                    "/api/admissions/*/assign-batch"
                ).hasRole("ADMIN")

                // ADMIN AND FACULTY: MARK ATTENDANCE
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/attendance/**"
                ).hasAnyRole("ADMIN", "FACULTY")

                // ADMIN AND FACULTY: VIEW STUDENT LIST
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/students"
                ).hasAnyRole("ADMIN", "FACULTY")

                // ADMIN ONLY: EDIT STUDENT
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/students/*"
                ).hasRole("ADMIN")

                // ADMIN ONLY: DELETE STUDENT
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/students/*"
                ).hasRole("ADMIN")

                // STUDENT, FACULTY AND ADMIN: OTHER STUDENT RECORDS
                .requestMatchers("/api/students/**")
                .hasAnyRole("ADMIN", "FACULTY", "STUDENT")

                // ADMIN ONLY: VIEW ALL ATTENDANCE HISTORY
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/attendance"
                ).hasRole("ADMIN")

                // VIEW STUDENT ATTENDANCE
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/attendance/**"
                ).hasAnyRole("ADMIN", "FACULTY", "STUDENT")

                // ADMIN ONLY: VIEW ALL PAYMENT HISTORY
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/fees"
                ).hasRole("ADMIN")

                // VIEW PAYMENT HISTORY BY STUDENT
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/fees/**"
                ).hasAnyRole("ADMIN", "FACULTY", "STUDENT")

                // ALL OTHER PROTECTED ENDPOINTS
                .anyRequest().authenticated()
            )

            .addFilterBefore(
                jwt,
                UsernamePasswordAuthenticationFilter.class
            )

            .build();
    }

    // CORS CONFIGURATION
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(List.of(
            "http://localhost:5173",
            "http://127.0.0.1:5173"
        ));

        configuration.setAllowedMethods(List.of(
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        ));

        configuration.setAllowedHeaders(List.of(
            "Authorization",
            "Content-Type",
            "Accept"
        ));

        configuration.setExposedHeaders(List.of(
            "Authorization"
        ));

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
            "/**",
            configuration
        );

        return source;
    }
}
