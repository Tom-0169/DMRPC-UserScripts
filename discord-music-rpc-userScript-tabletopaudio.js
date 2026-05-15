registerParser({
    domain: "tabletopaudio.com",
    authors: "Tom ©",
    authorsLinks: "",
    title: "tabletopaudio",
    description: "Tabletop Audio parser",
    lastUpdated: "1778879614356",
    mode: "listen",
    watchAutoDetect: "disable",
    homepage: "https://tabletopaudio.com/",
    urlPatterns: [/.*/],

    fn: function () {

        let title = "";
        let artist = "Tabletop Audio";
        let image = "";
        let source = "Tabletop Audio";
        let songUrl = window.location.href;

        let timePassed = null;
        let duration = null;

        let buttons = [
            {
                link: "https://tabletopaudio.com/",
                text: "Open Tabletop Audio",
            },
        ];

        let isPlaying = false;

        // Current playing title
        const nowPlaying = document.querySelector(
            '#now-playing > span.green'
        );

        // Audio element
        const audio = document.querySelector("audio");

        if (nowPlaying) {

            title = nowPlaying.textContent.trim();

            // Playback state
            isPlaying = !!(
                audio &&
                !audio.paused &&
                !audio.ended
            );

            // Convert title into image filename
            const slug = title
                .toLowerCase()
                .replace(/[^a-z0-9]+/gi, "-")
                .replace(/^-|-$/g, "");

            image = `https://images.tabletopaudio.com/${slug}.jpg`;

            // Playback timing
            if (audio) {

                timePassed = Math.floor(audio.currentTime);

                if (!isNaN(audio.duration)) {
                    duration = Math.floor(audio.duration);
                }
            }
        }

        return {
            title,
            artist,
            image,
            source,
            songUrl,
            duration,
            timePassed,
            buttons,
            isPlaying,
        };
    },
});