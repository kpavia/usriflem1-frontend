function Video(props) {
    const title = props.title;
    const link = props.link;
    
    return (
        <div className="mb-5">
            <h4>{title}</h4>
            <div className="ratio ratio-16x9">
                <iframe
                  src={link}
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin">
                </iframe>
            </div>
        </div>
    )
}
export default Video;
