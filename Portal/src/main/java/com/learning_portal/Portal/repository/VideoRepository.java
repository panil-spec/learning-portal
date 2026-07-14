package com.learning_portal.Portal.repository;

import com.learning_portal.Portal.entity.Video;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideoRepository extends JpaRepository<Video,Long> {
}
