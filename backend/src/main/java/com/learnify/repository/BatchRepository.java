
package com.learnify.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.learnify.entity.Batch;

public interface BatchRepository extends JpaRepository<Batch, Long> {

    List<Batch> findByActiveTrueOrderByNameAsc();

    List<Batch> findByFacultyId(Long facultyId);

    long countByIdAndActiveTrue(Long id);

    long countByActiveTrue();
}
