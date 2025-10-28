import React, { useRef } from 'react';
import './VideoPlayer.css';

const VideoPlayer = () => {
    const videoRef = useRef(null);

    // List of available videos for the bonus feature
    const videoList = [
        {
            id: 1,
            name: "Big Buck Bunny",
            url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        },
        {
            id: 2,
            name: "Elephant's Dream",
            url: "https://archive.org/download/ElephantsDream/ed_hd.mp4"
        },
        {
            id: 3,
            name: "Sintel",
            url: "https://archive.org/download/Sintel/sintel-2048-surround.mp4"
        }
    ];

    // Play video function
    const handlePlay = () => {
        if (videoRef.current) {
            videoRef.current.play();
        }
    };

    // Pause video function
    const handlePause = () => {
        if (videoRef.current) {
            videoRef.current.pause();
        }
    };

    // Rewind video by 5 seconds
    const handleRewind = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 5);
        }
    };

    // Forward video by 5 seconds
    const handleForward = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = Math.min(
                videoRef.current.duration,
                videoRef.current.currentTime + 5
            );
        }
    };

    // Toggle fullscreen mode
    const handleFullscreen = () => {
        if (videoRef.current) {
            if (videoRef.current.requestFullscreen) {
                videoRef.current.requestFullscreen();
            } else if (videoRef.current.webkitRequestFullscreen) {
                // Safari support
                videoRef.current.webkitRequestFullscreen();
            } else if (videoRef.current.msRequestFullscreen) {
                // IE/Edge support
                videoRef.current.msRequestFullscreen();
            }
        }
    };

    // Handle video selection change
    const handleVideoChange = (event) => {
        const selectedVideoUrl = event.target.value;
        if (videoRef.current && selectedVideoUrl) {
            // Pause current video before switching
            videoRef.current.pause();
            // Set new video source
            videoRef.current.src = selectedVideoUrl;
            // Load and play the new video
            videoRef.current.load();
        }
    };

    return (
        <div className="video-player-container">
            <h1>React Video Player</h1>

            {/* Video Selection Dropdown - Bonus Feature */}
            <div className="video-selector">
                <label htmlFor="video-select">Choose a video:</label>
                <select
                    id="video-select"
                    onChange={handleVideoChange}
                    defaultValue={videoList[0].url}
                >
                    {videoList.map((video) => (
                        <option key={video.id} value={video.url}>
                            {video.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Video Element */}
            <div className="video-wrapper">
                <video
                    ref={videoRef}
                    width="800"
                    height="450"
                    controls={false} // Disable default controls since we're creating custom ones
                    preload="metadata"
                    src={videoList[0].url} // Default to first video
                >
                    Your browser does not support the video tag.
                </video>
            </div>

            {/* Custom Control Buttons */}
            <div className="controls">
                <button
                    className="control-btn play-btn"
                    onClick={handlePlay}
                    title="Play"
                >
                    ▶️ Play
                </button>

                <button
                    className="control-btn pause-btn"
                    onClick={handlePause}
                    title="Pause"
                >
                    ⏸️ Pause
                </button>

                <button
                    className="control-btn rewind-btn"
                    onClick={handleRewind}
                    title="Rewind 5 seconds"
                >
                    ⏪ -5s
                </button>

                <button
                    className="control-btn forward-btn"
                    onClick={handleForward}
                    title="Forward 5 seconds"
                >
                    ⏩ +5s
                </button>

                <button
                    className="control-btn fullscreen-btn"
                    onClick={handleFullscreen}
                    title="Fullscreen"
                >
                    🔳 Fullscreen
                </button>
            </div>

            {/* Instructions */}
            <div className="instructions">
                <h3>Features:</h3>
                <ul>
                    <li>✅ Play/Pause video using custom buttons</li>
                    <li>✅ Rewind (-5s) and Forward (+5s) functionality</li>
                    <li>✅ Fullscreen mode</li>
                    <li>✅ Video switching with dropdown (Bonus feature)</li>
                    <li>✅ All controls implemented using useRef (no useState for video control)</li>
                </ul>
            </div>
        </div>
    );
};

export default VideoPlayer;