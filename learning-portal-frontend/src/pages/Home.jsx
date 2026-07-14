import { useEffect, useState } from "react";
import api from "../services/api";
import VideoCard from "../components/VideoCard";

function Home() {

    const [videos, setVideos] = useState([]);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {

        try {

            const response = await api.get("/videos");

            setVideos(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-5">

            <div className="text-center mb-5">

                <h1 className="fw-bold text-primary">
                    📚 Learning Portal
                </h1>

                <p className="text-muted">
                    Learn Anytime, Anywhere
                </p>

            </div>

            <div className="row">

                {
                    videos.map((video) => (

                        <div
                            key={video.id}
                            className="col-md-4 mb-4"
                        >

                            <VideoCard video={video} />

                        </div>

                    ))
                }

            </div>

        </div>

    );

}

export default Home;