import {
    useEffect,
    useState,
} from "react";

import { wedding } from "../config";

function getRemainingTime(): number {
    const target =
        Date.parse(wedding.target);

    if (!Number.isFinite(target)) {
        return 0;
    }

    return Math.max(
        0,
        Math.floor(
            (target - Date.now()) / 1000
        )
    );
}

export default function Countdown() {
    const [remaining, setRemaining] =
        useState(getRemainingTime);

    useEffect(() => {
        const interval =
            window.setInterval(() => {
                setRemaining(
                    getRemainingTime()
                );
            }, 1000);

        return () => {
            window.clearInterval(interval);
        };
    }, []);

    const days =
        Math.floor(remaining / 86400);

    const hours =
        Math.floor(remaining / 3600) % 24;

    const minutes =
        Math.floor(remaining / 60) % 60;

    const seconds =
        remaining % 60;

    const items = [
        {
            label: "Hari",
            value: days,
        },
        {
            label: "Jam",
            value: hours,
        },
        {
            label: "Menit",
            value: minutes,
        },
        {
            label: "Detik",
            value: seconds,
        },
    ];

    return (
        <div
            className="countdown"
            aria-label="Hitung mundur pernikahan"
        >
            {items.map((item) => (
                <div
                    key={item.label}
                    className="countdown-item"
                >
                    <strong>
                        {String(item.value).padStart(
                            2,
                            "0"
                        )}
                    </strong>

                    <small>
                        {item.label}
                    </small>
                </div>
            ))}
        </div>
    );
}