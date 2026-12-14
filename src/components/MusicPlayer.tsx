import {
    forwardRef,
    useImperativeHandle,
    useRef,
    useState,
} from "react";

import {
    Music,
    Play,
    Pause,
} from "lucide-react";

import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

export type MusicPlayerHandle = {
    play: () => void;
    pause: () => void;
};

type MusicPlayerProps = {
    visible: boolean;
};

/* =====================================
   MUSIC PLAYER
===================================== */

const MusicPlayer = forwardRef<
    MusicPlayerHandle,
    MusicPlayerProps
>(function MusicPlayer({ visible }, ref) {
    const audioRef =
        useRef<HTMLAudioElement>(null);

    const initialized =
        useRef(false);

    const [playing, setPlaying] =
        useState(false);

    const [audioError, setAudioError] =
        useState(false);

    /* =====================================
       GET MUSIC START POSITION
    ===================================== */

    function getStartPosition(
        audio: HTMLAudioElement
    ): number {
        const configuredStart =
            Number(wedding.music.startAt);

        const startAt =
            Number.isFinite(configuredStart)
                ? Math.max(0, configuredStart)
                : 0;

        if (
            Number.isFinite(audio.duration) &&
            startAt >= audio.duration
        ) {
            return 0;
        }

        return startAt;
    }

    /* =====================================
       GET MUSIC END POSITION
    ===================================== */

    function getEndPosition(
        audio: HTMLAudioElement
    ): number | null {
        const endAt =
            wedding.music.endAt;

        const startAt =
            getStartPosition(audio);

        if (
            typeof endAt !== "number" ||
            !Number.isFinite(endAt) ||
            endAt <= startAt
        ) {
            return null;
        }

        if (
            Number.isFinite(audio.duration)
        ) {
            return Math.min(
                endAt,
                audio.duration
            );
        }

        return endAt;
    }

    /* =====================================
       INITIALIZE AUDIO
    ===================================== */

    function initializeAudio(
        audio: HTMLAudioElement
    ) {
        audio.volume =
            Math.max(
                0,
                Math.min(
                    1,
                    wedding.music.volume
                )
            );

        if (
            !initialized.current &&
            audio.readyState >= 1
        ) {
            audio.currentTime =
                getStartPosition(audio);

            initialized.current = true;
        }
    }

    /* =====================================
       PLAYBACK ERROR HANDLER
    ===================================== */

    function handlePlaybackError(
        error: unknown
    ) {
        if (
            error instanceof DOMException &&
            error.name === "AbortError"
        ) {
            return;
        }

        console.error(
            "Music playback error:",
            error
        );

        setPlaying(false);

        setAudioError(true);
    }

    /* =====================================
       PLAY MUSIC
    ===================================== */

    function playMusic() {
        if (!wedding.music.enabled) return;

        const audio =
            audioRef.current;

        if (!audio) return;

        setAudioError(false);

        if (audio.error) {
            initialized.current = false;

            audio.load();
        }

        initializeAudio(audio);

        if (audio.readyState >= 1) {
            const startAt =
                getStartPosition(audio);

            const endAt =
                getEndPosition(audio);

            /*
                Pastikan posisi playback berada
                di dalam rentang yang ditentukan.
            */

            if (
                audio.currentTime < startAt ||
                (
                    endAt !== null &&
                    audio.currentTime >= endAt
                ) ||
                audio.ended
            ) {
                audio.currentTime =
                    startAt;
            }
        }

        /*
            play() tetap dipanggil langsung
            dari interaksi pengguna agar
            kompatibel dengan mobile browser.
        */

        void audio
            .play()
            .catch(handlePlaybackError);
    }

    /* =====================================
       PAUSE MUSIC
    ===================================== */

    function pauseMusic() {
        audioRef.current?.pause();
    }

    /* =====================================
       TOGGLE MUSIC
    ===================================== */

    function toggleMusic() {
        const audio =
            audioRef.current;

        if (!audio) return;

        if (audio.paused || audio.ended) {
            playMusic();
        } else {
            pauseMusic();
        }
    }

    /* =====================================
       CUSTOM MUSIC RANGE

       Qulby & Amalia:
       00:44 - 01:31
    ===================================== */

    function handleTimeUpdate() {
        const audio =
            audioRef.current;

        if (
            !audio ||
            audio.paused ||
            audio.seeking
        ) {
            return;
        }

        const startAt =
            getStartPosition(audio);

        const endAt =
            getEndPosition(audio);

        /*
            Mencegah playback berjalan
            sebelum timestamp awal.
        */

        if (
            audio.currentTime < startAt
        ) {
            audio.currentTime =
                startAt;

            return;
        }

        /*
            Apabila endAt tidak tersedia,
            biarkan musik berjalan sampai akhir.
        */

        if (endAt === null) {
            return;
        }

        /*
            Ketika mencapai endAt:
            - Loop aktif: kembali ke startAt.
            - Loop nonaktif: hentikan playback.
        */

        if (
            audio.currentTime >= endAt
        ) {
            if (wedding.music.loop) {
                audio.currentTime =
                    startAt;
            } else {
                audio.pause();

                audio.currentTime =
                    startAt;

                setPlaying(false);
            }
        }
    }

    /* =====================================
       HANDLE MUSIC ENDED
    ===================================== */

    function handleEnded() {
        const audio =
            audioRef.current;

        if (!audio) return;

        const startAt =
            getStartPosition(audio);

        if (!wedding.music.loop) {
            audio.currentTime =
                startAt;

            setPlaying(false);

            return;
        }

        audio.currentTime =
            startAt;

        void audio
            .play()
            .catch(handlePlaybackError);
    }

    /* =====================================
       EXPOSE MUSIC PLAYER CONTROLS
    ===================================== */

    useImperativeHandle(ref, () => ({
        play: playMusic,

        pause: pauseMusic,
    }));

    /* =====================================
       DISABLE MUSIC
    ===================================== */

    if (!wedding.music.enabled) {
        return null;
    }

    /* =====================================
       NATIVE LOOP CONFIGURATION
    ===================================== */

    const useNativeLoop =
        wedding.music.loop &&
        wedding.music.startAt === 0 &&
        (
            typeof wedding.music.endAt !== "number" ||
            !Number.isFinite(wedding.music.endAt) ||
            wedding.music.endAt <= 0
        );

    /* =====================================
       RENDER
    ===================================== */

    return (
        <>
            <audio
                ref={audioRef}
                src={wedding.music.src}
                preload="auto"
                loop={useNativeLoop}
                onLoadedMetadata={(event) => {
                    initializeAudio(
                        event.currentTarget
                    );
                }}
                onTimeUpdate={handleTimeUpdate}
                onPlaying={() => {
                    setPlaying(true);

                    setAudioError(false);
                }}
                onPause={() => {
                    setPlaying(false);
                }}
                onEnded={handleEnded}
                onError={() => {
                    setPlaying(false);

                    setAudioError(true);
                }}
            />

            {/* =====================================
                MUSIC CONTROL BUTTON
            ===================================== */}

            {visible && (
                <>
                    <button
                        type="button"
                        className="music-control"
                        onClick={toggleMusic}
                        aria-label={
                            playing
                                ? "Jeda musik"
                                : "Putar musik"
                        }
                        aria-pressed={playing}
                        title={wedding.music.title}
                    >
                        {playing ? (
                            <Pause
                                size={17}
                                fill="currentColor"
                            />
                        ) : audioError ? (
                            <Music size={17} />
                        ) : (
                            <Play
                                size={17}
                                fill="currentColor"
                            />
                        )}
                    </button>

                    {/* =====================================
                        MUSIC ERROR NOTIFICATION
                    ===================================== */}

                    {audioError && (
                        <div
                            className="audio-note"
                            role="status"
                        >
                            Musik belum dapat diputar.
                            Ketuk tombol untuk mencoba lagi.
                        </div>
                    )}
                </>
            )}
        </>
    );
});

export default MusicPlayer;