import { useNavigate } from "react-router-dom";

function VideoCard({ video }) {

    const navigate = useNavigate();

    return (

        <div className="card shadow-sm h-100">

            <img
                src={video.thumbnail}
                className="card-img-top"
                alt={video.title}
                style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body">

                <h5 className="card-title">
                    {video.title}
                </h5>

                <p className="card-text">
                    {video.description}
                </p>

                <button
                    className="btn btn-primary w-100"
                    onClick={() => navigate(`/watch/${video.id}`)}
                >
                    ▶ Watch Video
                </button>

            </div>

        </div>

    );

}

export default VideoCard;