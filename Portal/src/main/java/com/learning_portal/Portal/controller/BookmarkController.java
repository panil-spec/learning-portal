package com.learning_portal.Portal.controller;

import com.learning_portal.Portal.entity.Bookmark;
import com.learning_portal.Portal.service.BookmarkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookmarks")
@CrossOrigin("*")
public class BookmarkController {

    @Autowired
    private BookmarkService bookmarkService;

    @PostMapping
    public Bookmark saveBookmark(@RequestBody Bookmark bookmark) {
        return bookmarkService.saveBookmark(bookmark);
    }

    @GetMapping("/video/{videoId}")
    public List<Bookmark> getBookmarksByVideoId(@PathVariable Long videoId) {
        return bookmarkService.getBookmarksByVideoId(videoId);
    }

    @DeleteMapping("/{id}")
    public void deleteBookmark(@PathVariable Long id) {
        bookmarkService.deleteBookmark(id);
    }

}