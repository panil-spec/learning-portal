package com.learning_portal.Portal.service;

import com.learning_portal.Portal.entity.Bookmark;

import java.util.List;

public interface BookmarkService {

    Bookmark saveBookmark(Bookmark bookmark);

    List<Bookmark> getBookmarksByVideoId(Long videoId);

    void deleteBookmark(Long id);

}