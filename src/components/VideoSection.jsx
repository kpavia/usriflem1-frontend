import Video from './Video';


function VideoSection({title, videos}) {
    return (
        <div>
            <h2 className="mt-3">{title}</h2>
            <div className="row mb-5 mt-5">
                {videos.map((video) => (
                    <div className="col-6" key={video.link}>
                        <Video title={video.title} link={video.link} />
                    </div>
                ))}
            </div>
        </div>
        
    )
}
export default VideoSection;