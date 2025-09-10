import React, { useState, useEffect, useRef } from "react";
import "./List_of_video.css";
import "./Video.css";

// ✅ Video Player Component
function VideoPlayer({ video, videoRef, handleGetTime }) {
  const handleLoaded = () => {
    if (video.videoTime) {
      videoRef.current.currentTime = video.videoTime;
    }
  };

  const handleEnded = () => {
    let stored = JSON.parse(localStorage.getItem("data")) || [];
    stored = stored.filter((v) => v.id !== video.id);
    localStorage.setItem("data", JSON.stringify(stored));
  };

  return (
    <>
      <section id="Video" className="video_container">
    <video
  key={video.id}   // ✅ ensures re-render on change
  ref={videoRef}
  src={video.src}
  id={video.id}
  poster={video.thumbnail}
  onTimeUpdate={handleGetTime}
  onLoadedMetadata={handleLoaded}
  onEnded={handleEnded}
  controls
  controlsList="nodownload"
  autoPlay
  className="w-full rounded-2xl shadow-lg"
/>
      </section>
      <div className="video_detail">
        <h3>{video.title}</h3>
        <h5>{video.ep} | Tamil</h5>
        <p>{video.des}</p>
      </div>
    </>
  );
}

function Whatch({ setVideo, setActiveId, videoRef }) {
  let data = JSON.parse(localStorage.getItem("data")) || [];
  if (!Array.isArray(data)) data = [];

  const handleSelect = (item) => {
    setVideo(item);
    setActiveId(item.id);

    if (item.videoTime && videoRef.current) {
      videoRef.current.currentTime = item.videoTime;
    }
  };

  return (
    <div className="whatch-list">
      {data.length === 0 ? (
        <p style={{ color: "gray" }}>No uncompleted videos</p>
      ) : (
        data.map((item) => {
          const progress =
            item.duration && item.videoTime
              ? (item.videoTime / item.duration) * 100
              : 0;

          return (
            <div
              key={item.id}
              className="whatch"
              onClick={() => handleSelect(item)}
              style={{ position: "relative" }}
            >
              <div className="whatch-list-img_container">
                <img src={item.thumbnail} alt="thumbnail" />
              </div>

              {/* ✅ Progress bar */}
      <div className="progress-bar">
         <div
      className="progress-fill"
      style={{ width: `${progress}%` }}
        ></div>
      </div>
</div>
          );
        })
      )}
    </div>
  );
}
// ✅ Video Thumbnail
function VideoTemplate({ video, setVideo, activeId, setActiveId }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <a
      href="#Video"
      className="video_list_container"
      onClick={() => {
        setVideo(video);
        setActiveId(video.id);
      }}
      style={{
        backgroundColor: activeId === video.id ? "white" : "#191919",
        padding: "3px",
        color: "white",
        transition: "0.3s",
      }}
    >
      <div className="img_container">
        {!loaded && (
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#333",
              animation: "pulse 1.5s infinite",
            }}
          />
        )}
        <img
          src={video.thumbnail}
          alt="thumbnail"
          style={{ display: loaded ? "block" : "none" }}
          onLoad={() => setLoaded(true)}
        />
      </div>

      {loaded ? (
        <div className="video_info">
          <h5 className="title">{video.title}</h5>
          <h6 className="epi">{video.ep}</h6>
          <h6 className="audio">audio: Tamil</h6>
          <h6 className="des">{video.des}</h6>
        </div>
      ) : (
        <div
          style={{
            height: "60px",
            backgroundColor: "#222",
            borderRadius: "5px",
            marginTop: "5px",
            animation: "pulse 1.5s infinite",
          }}
        />
      )}

      <style>{`
        @keyframes pulse {
          0% { background-color: #333; }
          50% { background-color: #444; }
          100% { background-color: #333; }
        }
      `}</style>
    </a>
  );
}

// ✅ Parent Component
function List_of_video() {
  const [videoList, setVideoList] = useState([]);
  const [video, setVideo] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const videoRef = useRef(null);

  // Save progress
  const handleGetTime = () => {
  if (videoRef.current && activeId) {
    let currentVideo = {
      ...video,
      videoTime: videoRef.current.currentTime,
      duration: videoRef.current.duration,   // ✅ save duration too
    };

    let stored = JSON.parse(localStorage.getItem("data")) || [];
    if (!Array.isArray(stored)) stored = [];

    if (videoRef.current.currentTime < videoRef.current.duration) {
      const index = stored.findIndex((v) => v.id === currentVideo.id);

      if (index !== -1) {
        stored[index] = currentVideo; // update full object
      } else {
        stored.unshift(currentVideo);
      }
    } else {
      stored = stored.filter((v) => v.id !== currentVideo.id);
    }

    localStorage.setItem("data", JSON.stringify(stored));
  }
};
  // Load video list from JSON
  useEffect(() => {
    fetch("./data.json")
      .then((res) => res.json())
      .then((data) => {
        setVideoList(data);
        if (data.length > 0) {
          setVideo(data[0]);
          setActiveId(data[0].id);
        }
      })
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  return (
    <>
      {video && (
        <VideoPlayer
          video={video}
          videoRef={videoRef}
          handleGetTime={handleGetTime}
        />
      )}

      <h3 className="whatch-title">Whatch List</h3>
<Whatch
  setVideo={setVideo}   // use the correct prop name
  setActiveId={setActiveId}
  videoRef={videoRef}
/>

      <h3 className="title_of_list">Naruto Episodes</h3>
      <div className="List_of_video">
        {videoList.map((v) => (
          <VideoTemplate
            key={v.id}
            video={v}
            setVideo={setVideo}
            activeId={activeId}
            setActiveId={setActiveId}
          />
        ))}
      </div>

      <footer>
        <p>
          © 2025 My Website | <a href="#about">About</a> |{" "}
          <a href="#contact">Contact</a>
        </p>
      </footer>
    </>
  );
}

export default List_of_video;