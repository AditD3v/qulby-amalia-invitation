import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type FormEvent,
} from "react";

import {
    Send,
    MessageCircleHeart,
    RefreshCw,
    LoaderCircle,
    CircleCheck,
    CircleAlert,
} from "lucide-react";

import {
    getWeddingWishes,
    submitRsvp,
    type Attendance,
    type WeddingWish,
} from "../services/rsvp.service";

import { wedding } from "../config";

type RsvpProps = {
    id: string;
    guest: string;
    background?: string;
};

type Feedback = {
    type: "success" | "error";
    message: string;
};

function formatTimestamp(
    timestamp: string
): string {
    const date =
        new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    return new Intl.DateTimeFormat(
        "id-ID",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Jakarta",
        }
    ).format(date);
}

export default function Rsvp({
    id,
    guest,
    background,
}: RsvpProps) {
    const configured =
        wedding.rsvp.enabled &&
        Boolean(wedding.rsvp.apiUrl.trim());

    const maxGuests =
        wedding.rsvp.maxGuests;

    /* =====================================
       FORM STATE
    ===================================== */

    const [name, setName] =
        useState(
            guest === wedding.opening.defaultGuest
                ? ""
                : guest
        );

    const [attendance, setAttendance] =
        useState<Attendance>("Hadir");

    const [count, setCount] =
        useState(1);

    const [message, setMessage] =
        useState("");

    /* =====================================
       WISHES STATE
    ===================================== */

    const [wishes, setWishes] =
        useState<WeddingWish[]>([]);

    const [loading, setLoading] =
        useState(false);

    const [submitting, setSubmitting] =
        useState(false);

    const [wishesError, setWishesError] =
        useState("");

    const [feedback, setFeedback] =
        useState<Feedback | null>(null);

    const submitLock =
        useRef(false);

    const requestId =
        useRef(0);

    /* =====================================
       LOAD WISHES
    ===================================== */

    const loadWishes = useCallback(
        async () => {
            if (!configured) return;

            const currentRequest =
                ++requestId.current;

            setLoading(true);

            setWishesError("");

            try {
                const data =
                    await getWeddingWishes();

                if (
                    currentRequest ===
                    requestId.current
                ) {
                    setWishes(data);
                }
            } catch (error) {
                if (
                    currentRequest ===
                    requestId.current
                ) {
                    setWishesError(
                        error instanceof Error
                            ? error.message
                            : "Gagal memuat ucapan tamu."
                    );
                }
            } finally {
                if (
                    currentRequest ===
                    requestId.current
                ) {
                    setLoading(false);
                }
            }
        },
        [configured]
    );

    useEffect(() => {
        void loadWishes();

        return () => {
            requestId.current += 1;
        };
    }, [loadWishes]);

    /* =====================================
       ATTENDANCE
    ===================================== */

    function handleAttendance(
        value: Attendance
    ) {
        setAttendance(value);

        setCount(
            value === "Tidak Hadir"
                ? 0
                : 1
        );

        setFeedback(null);
    }

    /* =====================================
       VALIDATE FORM
    ===================================== */

    function validateForm(): string | null {
        if (!configured) {
            return "Layanan RSVP belum diaktifkan.";
        }

        if (!name.trim()) {
            return "Nama tamu wajib diisi.";
        }

        if (
            attendance !== "Hadir" &&
            attendance !== "Tidak Hadir"
        ) {
            return "Status kehadiran tidak valid.";
        }

        if (
            attendance === "Hadir" &&
            (
                !Number.isInteger(count) ||
                count < 1 ||
                count > maxGuests
            )
        ) {
            return `Jumlah tamu harus antara 1 sampai ${maxGuests} orang.`;
        }

        return null;
    }

    /* =====================================
       SUBMIT RSVP
    ===================================== */

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (submitLock.current) return;

        setFeedback(null);

        const validationError =
            validateForm();

        if (validationError) {
            setFeedback({
                type: "error",

                message: validationError,
            });

            return;
        }

        submitLock.current = true;

        setSubmitting(true);

        try {
            await submitRsvp({
                name: name.trim(),

                attendance,

                count:
                    attendance === "Tidak Hadir"
                        ? 0
                        : count,

                message: message.trim(),
            });

            setFeedback({
                type: "success",

                message:
                    "Terima kasih. Konfirmasi kehadiran berhasil dikirim.",
            });

            setMessage("");

            setCount(
                attendance === "Hadir"
                    ? 1
                    : 0
            );

            await loadWishes();

        } catch (error) {
            setFeedback({
                type: "error",

                message:
                    error instanceof Error
                        ? error.message
                        : "Gagal mengirim konfirmasi.",
            });

        } finally {
            submitLock.current = false;

            setSubmitting(false);
        }
    }

    const guestOptions =
        Array.from(
            { length: maxGuests },
            (_, index) => index + 1
        );

    if (!wedding.rsvp.enabled) {
        return null;
    }

    /* =====================================
       RENDER
    ===================================== */

    return (
        <section
            id={id}
            className="native-section rsvp-section"
            style={{
                backgroundImage:
                    `url("${background || wedding.background}")`,
            }}
        >
            <div className="section-inner reveal-content">

                <div className="section-heading">
                    <MessageCircleHeart
                        size={32}
                        strokeWidth={1.4}
                    />

                    <p className="section-eyebrow">
                        {wedding.couple}
                    </p>

                    <h2 className="section-title">
                        RSVP &amp; Wishes
                    </h2>

                    <p className="section-description">
                        {wedding.rsvp.title}
                    </p>
                </div>

                {!configured && (
                    <div
                        className="feedback error"
                        role="alert"
                    >
                        <CircleAlert size={17} />

                        <span>
                            Layanan RSVP belum diaktifkan.
                        </span>
                    </div>
                )}

                <form
                    className="rsvp-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor={`${id}-name`}>
                            Nama Tamu
                        </label>

                        <input
                            id={`${id}-name`}
                            type="text"
                            value={name}
                            required
                            maxLength={120}
                            autoComplete="name"
                            placeholder="Masukkan nama Anda"
                            disabled={submitting}
                            onChange={(event) => {
                                setName(event.target.value);

                                setFeedback(null);
                            }}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor={`${id}-attendance`}>
                            Konfirmasi Kehadiran
                        </label>

                        <select
                            id={`${id}-attendance`}
                            value={attendance}
                            disabled={submitting}
                            onChange={(event) => {
                                handleAttendance(
                                    event.target.value as Attendance
                                );
                            }}
                        >
                            <option value="Hadir">
                                Hadir
                            </option>

                            <option value="Tidak Hadir">
                                Tidak Hadir
                            </option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor={`${id}-count`}>
                            Jumlah Tamu
                        </label>

                        <select
                            id={`${id}-count`}
                            value={String(count)}
                            disabled={
                                submitting ||
                                attendance === "Tidak Hadir"
                            }
                            onChange={(event) => {
                                setCount(
                                    Number(event.target.value)
                                );

                                setFeedback(null);
                            }}
                        >
                            {attendance === "Tidak Hadir" ? (
                                <option value="0">
                                    0 Orang
                                </option>
                            ) : (
                                guestOptions.map((value) => (
                                    <option
                                        key={value}
                                        value={String(value)}
                                    >
                                        {value} Orang
                                    </option>
                                ))
                            )}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor={`${id}-message`}>
                            Ucapan Doa
                        </label>

                        <textarea
                            id={`${id}-message`}
                            value={message}
                            rows={4}
                            maxLength={1000}
                            placeholder="Tulis ucapan atau doa..."
                            disabled={submitting}
                            onChange={(event) => {
                                setMessage(
                                    event.target.value
                                );

                                setFeedback(null);
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        className="wedding-button rsvp-submit"
                        disabled={
                            submitting ||
                            !configured
                        }
                    >
                        {submitting ? (
                            <LoaderCircle
                                size={17}
                                className="spin"
                            />
                        ) : (
                            <Send size={17} />
                        )}

                        {submitting
                            ? "Mengirim..."
                            : wedding.rsvp.submitText}
                    </button>

                    {feedback && (
                        <div
                            className={
                                `feedback ${feedback.type}`
                            }
                            role={
                                feedback.type === "error"
                                    ? "alert"
                                    : "status"
                            }
                        >
                            {feedback.type === "success" ? (
                                <CircleCheck size={17} />
                            ) : (
                                <CircleAlert size={17} />
                            )}

                            <span>
                                {feedback.message}
                            </span>
                        </div>
                    )}

                </form>

                {/* =====================================
                    WEDDING WISHES
                ===================================== */}

                <div className="wishes-section">
                    <h3 className="wishes-title">
                        {wedding.rsvp.wishesTitle}

                        <MessageCircleHeart size={22} />
                    </h3>

                    <div className="wishes-toolbar">
                        <span>
                            {wishes.length} Ucapan
                        </span>

                        <button
                            type="button"
                            className="refresh-button"
                            disabled={
                                loading ||
                                submitting ||
                                !configured
                            }
                            onClick={() => {
                                void loadWishes();
                            }}
                        >
                            <RefreshCw
                                size={14}
                                className={
                                    loading ? "spin" : ""
                                }
                            />

                            Refresh
                        </button>
                    </div>

                    {loading && (
                        <div
                            className="wishes-state"
                            role="status"
                        >
                            <LoaderCircle
                                size={24}
                                className="spin"
                            />

                            <p>
                                Memuat ucapan tamu...
                            </p>
                        </div>
                    )}

                    {!loading && wishesError && (
                        <div className="wishes-state">
                            <CircleAlert size={23} />

                            <p>{wishesError}</p>
                        </div>
                    )}

                    {configured &&
                        !loading &&
                        !wishesError &&
                        wishes.length === 0 && (
                            <div className="wishes-state">
                                <MessageCircleHeart size={27} />

                                <p>
                                    Belum ada ucapan.
                                    Jadilah yang pertama
                                    memberikan doa terbaik.
                                </p>
                            </div>
                        )}

                    {!loading &&
                        !wishesError &&
                        wishes.length > 0 && (
                            <div className="wishes-list">
                                {wishes.map((wish, index) => (
                                    <article
                                        key={`${wish.id}-${index}`}
                                        className="wish-card"
                                    >
                                        <div className="wish-header">
                                            <strong>
                                                {wish.name}
                                            </strong>

                                            <span
                                                className={
                                                    wish.attendance === "Hadir"
                                                        ? "attendance-badge attending"
                                                        : "attendance-badge absent"
                                                }
                                            >
                                                {wish.attendance}
                                            </span>
                                        </div>

                                        {formatTimestamp(
                                            wish.createdAt
                                        ) && (
                                                <p className="wish-date">
                                                    {formatTimestamp(
                                                        wish.createdAt
                                                    )}
                                                </p>
                                            )}

                                        <p className="wish-message">
                                            {wish.message}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        )}

                </div>

            </div>
        </section>
    );
}