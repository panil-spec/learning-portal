package com.learning_portal.Portal.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.learning_portal.Portal.entity.Video;
import com.learning_portal.Portal.repository.VideoRepository;
import com.learning_portal.Portal.service.VideoService;

@Service
public class VideoServiceImpl implements VideoService {

    @Autowired
    private VideoRepository videoRepository;

    @Override
    public Video saveVideo(Video video) {
        return videoRepository.save(video);
    }

    @Override
    public List<Video> getAllVideos() {
        return videoRepository.findAll();
    }

    @Override
    public Video getVideoById(Long id) {
        return videoRepository.findById(id).orElse(null);
    }

    @Override
    public Video updateVideo(Long id, Video video) {

        Video existingVideo = videoRepository.findById(id).orElse(null);

        if (existingVideo != null) {
            existingVideo.setTitle(video.getTitle());
            existingVideo.setDescription(video.getDescription());
            existingVideo.setVideoUrl(video.getVideoUrl());
            existingVideo.setThumbnail(video.getThumbnail());

            return videoRepository.save(existingVideo);
        }

        return null;
    }

    @Override
    public void deleteVideo(Long id) {
        videoRepository.deleteById(id);
    }

}