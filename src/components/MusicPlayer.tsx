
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

    const [playing, setPlaying] =
        useState(false);

    const [audioError, setAudioError] =
        useState(false);

    /* =====================================
       APPLY AUDIO VOLUME
    ===================================== */

    function applyVolume(
        audio: HTMLAudioElement
    ) {
        const volume =
            wedding.music.volume;

        audio.volume =
            Number.isFinite(volume)
                ? Math.max(
                    0,
                    Math.min(1, volume)
                )
                : 0.7;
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

        /*
            Reload audio apabila sebelumnya
            terdapat error.
        */

        if (audio.error) {
            audio.load();
        }

        applyVolume(audio);

        /*
            Playback dipanggil secara langsung
            dari interaksi pengguna.

            Menggunakan native audio playback
            tanpa custom seeking agar kompatibel
            dengan Cloudflare Pages dan Vercel.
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

        if (
            audio.paused ||
            audio.ended ||
            audio.error
        ) {
            playMusic();
        } else {
            pauseMusic();
        }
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
       RENDER
    ===================================== */

    return (
        <>
            <audio
                ref={audioRef}
                src={wedding.music.src}
                preload="auto"
                loop={wedding.music.loop}
                onLoadedMetadata={(event) => {
                    applyVolume(
                        event.currentTarget
                    );
                }}
                onPlaying={() => {
                    setPlaying(true);

                    setAudioError(false);
                }}
                onPause={() => {
                    setPlaying(false);
                }}
                onEnded={() => {
                    setPlaying(false);
                }}
                onError={(event) => {
                    console.error(
                        "Music asset error:",
                        event.currentTarget.error
                    );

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
