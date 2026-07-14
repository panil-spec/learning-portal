function VideoPlayer({ videoRef, videoUrl }) {

    if (!videoUrl) {
        return <h3>Loading Video...</h3>;
    }

    return (
        <div style={{ marginBottom: "20px" }}>

            <video
                key={videoUrl}
                ref={videoRef}
                width="800"
                height="450"
                controls
                style={{
                    borderRadius: "10px",
                    border: "2px solid #ccc"
                }}
            >
                <source
                    src={videoUrl}
                    type="video/mp4"
                />

                Your browser does not support the video tag.

            </video>

        </div>
    );
}

export default VideoPlayer;