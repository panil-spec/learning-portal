package com.learning_portal.Portal.repository;

import com.learning_portal.Portal.entity.Bookmark;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {

    List<Bookmark> findByVideoId(Long videoId);

}