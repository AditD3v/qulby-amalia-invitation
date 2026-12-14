import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react";

import {
    MapPin,
    CircleAlert,
} from "lucide-react";

import {
    wedding,
    type Section,
} from "../config";

type MediaSectionProps = {
    section: Section;
    enabled: boolean;
    countdown?: ReactNode;
};

export default function MediaSection({
    section,
    enabled,
    countdown,
}: MediaSectionProps) {
    const sectionRef =
        useRef<HTMLElement>(null);

    const videoRef =
        useRef<HTMLVideoElement>(null);

    const [shouldLoad, setShouldLoad] =
        useState(false);

    const [loaded, setLoaded] =
        useState(false);

    const [failed, setFailed] =
        useState(false);

    /* =====================================
       LAZY LOAD
    ===================================== */

    useEffect(() => {
        const element =
            sectionRef.current;

        if (!element || !enabled) return;

        if (!("IntersectionObserver" in window)) {
            setShouldLoad(true);

            return;
        }

        const observer =
            new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setShouldLoad(true);

                        observer.disconnect();
                    }
                },
                {
                    rootMargin: "600px 0px",
                }
            );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [enabled]);

    /* =====================================
       VIDEO PLAYBACK
    ===================================== */

    useEffect(() => {
        const element =
            sectionRef.current;

        const video =
            videoRef.current;

        if (!element || !enabled) return;

        let visible = false;

        function updatePlayback() {
            if (!video || failed) return;

            if (visible && !document.hidden) {
                void video.play().catch(() => {
                    // Browser autoplay restriction.
                });
            } else {
                video.pause();
            }
        }

        if (!("IntersectionObserver" in window)) {
            visible = true;

            element.classList.add("entered");

            updatePlayback();

            return () => {
                video?.pause();
            };
        }

        const observer =
            new IntersectionObserver(
                ([entry]) => {
                    visible =
                        entry.isIntersecting &&
                        entry.intersectionRatio >= 0.2;

                    if (visible) {
                        element.classList.add("entered");
                    }

                    updatePlayback();
                },
                {
                    threshold: [0, 0.2, 0.6],
                }
            );

        observer.observe(element);

        document.addEventListener(
            "visibilitychange",
            updatePlayback
        );

        return () => {
            observer.disconnect();

            video?.pause();

            document.removeEventListener(
                "visibilitychange",
                updatePlayback
            );
        };
    }, [enabled, shouldLoad, failed]);

    /* =====================================
       OVERLAY POSITION
    ===================================== */

    const position =
        section.overlayPosition;

    const overlayStyle: CSSProperties = {
        left: `${position?.x ?? 50}%`,

        top: `${position?.y ?? 75}%`,

        width: `${position?.width ?? 70}%`,
    };

    const mapsUrl =
        section.mapsUrl ||
        wedding.event.akad.mapsUrl ||
        wedding.event.reception.mapsUrl;

    /* =====================================
       RENDER
    ===================================== */

    return (
        <section
            ref={sectionRef}
            id={section.id}
            className="media-section"
            aria-label={section.label}
            style={{
                backgroundImage:
                    section.background
                        ? `url("${section.background}")`
                        : undefined,
            }}
        >
            <div className="media-wrapper">

                {!loaded && !failed && (
                    <div className="video-loading">
                        <div className="loading-spinner" />
                    </div>
                )}

                {shouldLoad && !failed && (
                    <video
                        ref={videoRef}
                        src={section.video}
                        className={
                            `media-video ${loaded
                                ? "video-ready"
                                : ""
                            }`
                        }
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        disableRemotePlayback
                        aria-hidden="true"
                        onLoadedData={() => {
                            setLoaded(true);
                        }}
                        onError={() => {
                            setFailed(true);
                        }}
                    />
                )}

                {/* =====================================
                    VIDEO FALLBACK
                ===================================== */}

                {failed && (
                    <div className="video-error">
                        <CircleAlert size={26} />

                        <h2>{section.label}</h2>

                        {section.id === "home" && (
                            <>
                                <h2>{wedding.couple}</h2>

                                <p>{wedding.date}</p>
                            </>
                        )}

                        {section.id === "quote" && (
                            <>
                                <p>QS. Ar-Rum: 21</p>

                                <p>
                                    Dan di antara tanda-tanda
                                    kekuasaan-Nya ialah Dia
                                    menciptakan untukmu pasangan
                                    hidup agar kamu merasa tenteram
                                    kepadanya.
                                </p>
                            </>
                        )}

                        {section.id === "couple" && (
                            <>
                                <h2>
                                    {wedding.bride.name}
                                </h2>

                                <p>
                                    {wedding.bride.description}
                                </p>

                                <p>
                                    {wedding.bride.parents}
                                </p>
                            </>
                        )}

                        {section.id === "groom" && (
                            <>
                                <h2>
                                    {wedding.groom.name}
                                </h2>

                                <p>
                                    {wedding.groom.description}
                                </p>

                                <p>
                                    {wedding.groom.parents}
                                </p>
                            </>
                        )}

                        {section.id === "event" && (
                            <>
                                {wedding.event.akad.enabled && (
                                    <>
                                        <h2>
                                            {wedding.event.akad.title}
                                        </h2>

                                        <p>
                                            {wedding.event.akad.date}
                                        </p>

                                        <p>
                                            {wedding.event.akad.time}
                                        </p>
                                    </>
                                )}

                                {wedding.event.reception.enabled && (
                                    <>
                                        <h2>
                                            {wedding.event.reception.title}
                                        </h2>

                                        <p>
                                            {wedding.event.reception.date}
                                        </p>

                                        <p>
                                            {wedding.event.reception.time}
                                        </p>
                                    </>
                                )}
                            </>
                        )}

                        {section.id === "location" && (
                            <>
                                <h2>
                                    {wedding.event.akad.venue}
                                </h2>

                                <p>
                                    {wedding.event.akad.address}
                                </p>
                            </>
                        )}

                        {(section.id === "story" ||
                            section.id === "story-2") && (
                                <>
                                    <h2>Our Love Story</h2>

                                    <p>
                                        Video kisah perjalanan kami
                                        belum dapat ditampilkan.
                                    </p>
                                </>
                            )}

                        {section.id === "closing" && (
                            <>
                                <p>
                                    Merupakan suatu kehormatan
                                    dan kebahagiaan bagi kami
                                    apabila Bapak/Ibu/Saudara/i
                                    berkenan hadir dan
                                    memberikan doa restu.
                                </p>

                                <h2>{wedding.couple}</h2>
                            </>
                        )}
                    </div>
                )}

                {/* COUNTDOWN */}

                {section.overlay === "countdown" && (
                    <div
                        className={
                            `media-overlay ${failed
                                ? "overlay-fallback"
                                : ""
                            }`
                        }
                        style={overlayStyle}
                    >
                        {countdown}
                    </div>
                )}

                {/* GOOGLE MAPS */}

                {section.overlay === "maps" &&
                    mapsUrl && (
                        <div
                            className={
                                `media-overlay ${failed
                                    ? "overlay-fallback"
                                    : ""
                                }`
                            }
                            style={overlayStyle}
                        >
                            <a
                                href={mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="maps-button"
                            >
                                <MapPin size={17} />

                                {section.mapsButtonText ||
                                    "Lihat Lokasi"}
                            </a>
                        </div>
                    )}

            </div>
        </section>
    );
}