package com.learning_portal.Portal.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "bookmarks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Bookmark {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String bookmarkName;

    private Integer timestamp;
    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "video_id", nullable = false)
    private Video video;
}