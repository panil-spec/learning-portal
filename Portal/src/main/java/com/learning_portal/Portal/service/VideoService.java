package com.learning_portal.Portal.service;

import java.util.List;

import com.learning_portal.Portal.entity.Video;

public interface VideoService {

    Video saveVideo(Video video);

    List<Video> getAllVideos();

    Video getVideoById(Long id);

    Video updateVideo(Long id, Video video);

    void deleteVideo(Long id);

}