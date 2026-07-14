import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import VideoPlayer from "../components/VideoPlayer";
import BookmarkList from "../components/BookmarkList";

function WatchVideo() {

    const { id } = useParams();

    const [video, setVideo] = useState(null);
    const [bookmarks, setBookmarks] = useState([]);
    const [bookmarkName, setBookmarkName] = useState("");

    const videoRef = useRef(null);

    useEffect(() => {
        fetchVideo();
        fetchBookmarks();
    }, []);

    const fetchVideo = async () => {
        try {
            const response = await api.get(`/videos/${id}`);
            setVideo(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchBookmarks = async () => {
        try {
            const response = await api.get(`/bookmarks/video/${id}`);
            setBookmarks(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const addBookmark = async () => {

        if (bookmarkName.trim() === "") {
            alert("Please enter bookmark name");
            return;
        }

        try {

            const currentTime = Math.floor(videoRef.current.currentTime);

            await api.post("/bookmarks", {
                bookmarkName: bookmarkName,
                timestamp: currentTime,
                video: {
                    id: Number(id)
                }
            });

            setBookmarkName("");
            fetchBookmarks();

        } catch (error) {
            console.log(error);
        }

    };

    const jumpToBookmark = (time) => {

        if (videoRef.current) {
            videoRef.current.currentTime = time;
            videoRef.current.play();
        }

    };

    if (!video) {
        return <h2 className="text-center mt-5">Loading...</h2>;
    }

    return (

        <div className="container mt-4">

            <div className="card shadow-lg p-4">

                <h2 className="text-primary fw-bold">
                    {video.title}
                </h2>

                <p className="text-muted">
                    {video.description}
                </p>

                <VideoPlayer
                    videoRef={videoRef}
                    videoUrl={video.videoUrl}
                />

                <div className="row mt-4">

                    <div className="col-md-8">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Bookmark Name"
                            value={bookmarkName}
                            onChange={(e) => setBookmarkName(e.target.value)}
                        />

                    </div>

                    <div className="col-md-4">

                        <button
                            className="btn btn-success w-100"
                            onClick={addBookmark}
                        >
                            ➕ Add Bookmark
                        </button>

                    </div>

                </div>

                <hr />

                <BookmarkList
                    bookmarks={bookmarks}
                    onBookmarkClick={jumpToBookmark}
                />

            </div>

        </div>

    );

}

export default WatchVideo;