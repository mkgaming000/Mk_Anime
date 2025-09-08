import React, { useState, useEffect } from "react";
import "./List_of_video.css";
import "./Video.css";

// ✅ Video Player Component
function App({ video }) {
  return (
    <>
      <section id="Video" className="video_container">
        <video
          src={video.src}
          controls
          controlsList="nodownload"
          autoPlay
          className="w-full rounded-2xl shadow-lg"
        ></video>
      </section>
      <div className="video_detail">
        <h3>{video.title}</h3>
        <h5>{video.ep} | Tamil</h5>
        <p>{video.des}</p>
      </div>
    </>
  );
}

// ✅ Video Template (thumbnail)

function Video_template({ video, set_video, activeId, setActiveId }) {
  const [loaded, setLoaded] = useState(false); // track image load

  return (
    <a
      href="#Video"
      className="video_list_container"
      onClick={() => {
        set_video(video); // store whole object
        setActiveId(video.id);
      }}
      style={{
        backgroundColor: activeId === video.id ? "white" : "#191919",
        padding: "3px",
        color:"white", 
        transition: "0.3s",
      }}
    >
      <div className="img_container">
        {/* Skeleton placeholder */}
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
        // Skeleton for text info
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

      {/* Pulse animation */}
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

// ✅ Video List Component (Parent)
function List_of_video() {
  const [videoList, setVideoList] = useState([]); // store videos
  const [video, setVideo] = useState(null); // current video object
  const [activeId, setActiveId] = useState(null); // active thumbnail

  // ✅ Fetch data.json once
  useEffect(() => {
    fetch("./data.json")
      .then((res) => res.json())
      .then((data) => {
        setVideoList(data);
        if (data.length > 0) {
          setVideo(data[0]); // set whole object
          setActiveId(data[0].id); // set first active
        }
      })
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  return (
    <>
      {/* Video Player */}
      {video && <App video={video} />}

      <h3 className="title_of_list">Naruto Episodes</h3>


      {/* Thumbnails */}
      <div className="List_of_video">
        {videoList.map((v) => (
          <Video_template
            key={v.id}
            video={v}
            set_video={setVideo}
            activeId={activeId}
            setActiveId={setActiveId}
          />
        ))}
      </div>
      
    <footer>
    <p>© 2025 My Website | 
       <a href="#about">About</a> | 
       <a href="#contact">Contact</a>
    </p>
    </footer>
      
    </>
  );
}

export default List_of_video;