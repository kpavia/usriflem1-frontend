import VideoSection from '../components/VideoSection'
import { useState, useEffect } from 'react'


function VideosPage() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    useEffect(() => {
        fetch(`${apiBaseUrl}/v1/videos`)
        .then((response) => response.json())
        .then((data) => {
            setVideos(data)
            setLoading(false)
        })
        .catch((err) => {
            setError(err.message)
            setLoading(false)
        })
    }, [])

    if (loading) {
        return <p>Loading...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }

    const grouped = videos.reduce((acc, video) => {
        if (!acc[video.category]) {
            acc[video.category] = { display: video.category_display, videos: [] }
        }
        acc[video.category].videos.push(video)
        return acc
    }, {})

    return (
        <>
            {Object.entries(grouped).map(([category, { display, videos }]) => (
                <VideoSection key={category} title={display} videos={videos} />
            ))}
        </>
    )
}
export default VideosPage;