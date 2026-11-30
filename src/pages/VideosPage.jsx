import { useEffect, useState } from 'react';
import VideoSection from '../components/VideoSection';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;


function VideosPage() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const controller = new AbortController();

        fetch(`${apiBaseUrl}/v1/videos/`, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
                return response.json();
            })
            .then((data) => {
                setVideos(data);
                setLoading(false);
            })
            .catch((err) => {
                if (err.name === 'AbortError') return;
                setError(err.message);
                setLoading(false);
            });

        return () => controller.abort();
    }, []);

    // Group by category, keeping the API's order (military, maintenance, production history).
    const groups = [];
    for (const video of videos) {
        let group = groups.find((g) => g.category === video.category);
        if (!group) {
            group = { category: video.category, display: video.category_display, videos: [] };
            groups.push(group);
        }
        group.videos.push(video);
    }
    const visibleGroups = filter === 'all' ? groups : groups.filter((g) => g.category === filter);

    return (
        <>
            <title>Training Films — US Rifle M1</title>

            <div className="container-site">
                <div className="videos-head">
                    <div className="videos-head__copy">
                        <span className="eyebrow">Film Library</span>
                        <h1>Training films &amp; history</h1>
                        <p>Wartime Army training films, step-by-step maintenance, and the story of the rifle's production.</p>
                    </div>
                    {groups.length > 1 && (
                        <div className="chips" role="group" aria-label="Filter films by category">
                            <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                                All {videos.length}
                            </button>
                            {groups.map((g) => (
                                <button
                                    key={g.category}
                                    type="button"
                                    className="chip"
                                    aria-pressed={filter === g.category}
                                    onClick={() => setFilter(g.category)}
                                >
                                    {g.display}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="video-sections">
                    {loading && <div className="status-panel" role="status"><p>Loading films…</p></div>}
                    {error && (
                        <div className="status-panel status-panel--error" role="alert">
                            <h2>Couldn't load the films</h2>
                            <p>{error}</p>
                        </div>
                    )}
                    {visibleGroups.map((g) => (
                        <VideoSection key={g.category} title={g.display} videos={g.videos} />
                    ))}
                </div>
            </div>
        </>
    );
}
export default VideosPage;
