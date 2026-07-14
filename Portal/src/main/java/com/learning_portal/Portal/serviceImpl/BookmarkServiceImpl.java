package com.learning_portal.Portal.serviceimpl;

import com.learning_portal.Portal.entity.Bookmark;
import com.learning_portal.Portal.entity.Video;
import com.learning_portal.Portal.repository.BookmarkRepository;
import com.learning_portal.Portal.repository.VideoRepository;
import com.learning_portal.Portal.service.BookmarkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookmarkServiceImpl implements BookmarkService {

    @Autowired
    private BookmarkRepository bookmarkRepository;

    @Autowired
    private VideoRepository videoRepository;

    @Override
    public Bookmark saveBookmark(Bookmark bookmark) {

        Long videoId = bookmark.getVideo().getId();

        Video video = videoRepository.findById(videoId).orElse(null);

        if (video != null) {
            bookmark.setVideo(video);
            return bookmarkRepository.save(bookmark);
        }

        return null;
    }

    @Override
    public List<Bookmark> getBookmarksByVideoId(Long videoId) {
        return bookmarkRepository.findByVideoId(videoId);
    }

    @Override
    public void deleteBookmark(Long id) {
        bookmarkRepository.deleteById(id);
    }
}