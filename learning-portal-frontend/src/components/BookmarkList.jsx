function BookmarkList({ bookmarks, onBookmarkClick }) {

    const formatTime = (seconds) => {

        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

    };

    return (

        <div>

            <h4 className="mb-3">
                📌 Saved Bookmarks
            </h4>

            {
                bookmarks.length === 0 ? (

                    <div className="alert alert-warning">
                        No Bookmarks Found
                    </div>

                ) : (

                    bookmarks.map((bookmark) => (

                        <div
                            key={bookmark.id}
                            className="card mb-2 shadow-sm"
                            style={{ cursor: "pointer" }}
                            onClick={() => onBookmarkClick(bookmark.timestamp)}
                        >

                            <div className="card-body d-flex justify-content-between">

                                <div>

                                    <h6 className="mb-1">
                                        {bookmark.bookmarkName}
                                    </h6>

                                    <small className="text-muted">
                                        Resume Video
                                    </small>

                                </div>

                                <span className="badge bg-primary fs-6">

                                    {formatTime(bookmark.timestamp)}

                                </span>

                            </div>

                        </div>

                    ))

                )
            }

        </div>

    );

}

export default BookmarkList;