import Video from './Video';


function VideoSection({ title, videos }) {
    const headingId = `videos-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    return (
        <section className="video-section" aria-labelledby={headingId}>
            <div className="video-section__head">
                <h2 id={headingId}>{title}</h2>
                <span className="video-section__count">
                    {videos.length} {videos.length === 1 ? 'film' : 'films'}
                </span>
            </div>
            <div className="video-grid">
                {videos.map((video) => (
                    <Video key={video.link} title={video.title} link={video.link} />
                ))}
            </div>
        </section>
    );
}
export default VideoSection;
