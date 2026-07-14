package com.learning_portal.Portal.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "videos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Video {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String description;

    @Column(nullable = false)
    private String videoUrl;

    private String thumbnail;
    @JsonManagedReference
    @OneToMany(mappedBy = "video", cascade = CascadeType.ALL)
    private List<Bookmark> bookmarks;
}