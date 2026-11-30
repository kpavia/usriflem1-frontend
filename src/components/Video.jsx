function Video({ title, link }) {
    return (
        <article className="video-card">
            <div className="video-frame">
                {/* loading="lazy" defers embeds below the fold until the user scrolls near them */}
                <iframe
                    src={link}
                    title={title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                />
            </div>
            <h3 className="video-card__title">{title}</h3>
        </article>
    );
}
export default Video;
