
export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;

    type:
        | "video"
        | "gallery"
        | "gift"
        | "rsvp";

    video?: string;
    background?: string;
    aspectRatio?: number;

    overlay?:
        | "countdown"
        | "maps";

    overlayPosition?: OverlayPosition;

    mapsUrl?: string;
    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "story"
    | "gallery"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};

export type MusicConfig = {
    enabled: boolean;
    src: string;
    title: string;
    volume: number;
    loop: boolean;
};

/* =====================================
   SHARED INFORMATION
===================================== */

const venue =
    "Kediaman Mempelai Wanita";

const address =
    "Desa Gembol RT 04/RW 02, Bogorejo, Kabupaten Blora, Jawa Tengah";

const mapsUrl =
    "https://maps.app.goo.gl/q5YXzFWidcYnX3BC8?g_st=ic";

const background =
    "/assets/images/background.jpeg";

/* =====================================
   WEDDING CONFIGURATION
===================================== */

export const wedding = {
    /* =====================================
       GENERAL INFORMATION
    ===================================== */

    couple: "Qulby & Amalia",

    date: "Minggu, 10 Januari 2027",

    target: "2027-01-10T08:00:00+07:00",

    background,

    cover: "/assets/images/share-cover.jpeg",

    /* =====================================
       BRIDE
    ===================================== */

    bride: {
        nickname: "Amalia",

        name: "Lailatul Amalia Nugrahani",

        parents:
            "Bapak Ali Imron & Ibu Muslimatun",

        description: "Putri pertama",
    },

    /* =====================================
       GROOM
    ===================================== */

    groom: {
        nickname: "Qulby",

        name: "Septian Ainul Qulby",

        parents:
            "Bapak Badarusalam Asyari (Alm.) & Ibu Nani Sukriswandari",

        description: "Putra pertama",
    },

    /* =====================================
       THEME

       Olive Green - Mahogany Brown
       Champagne - Warm Ivory
    ===================================== */

    theme: {
        primary: "#303B29",

        secondary: "#46563B",

        background: "#2B180F",

        text: "#FFFCF3",

        accent: "#D9C2AA",

        active: "#F3E9DC",

        border: "#B99B80",

        inputBackground: "#FFFCF3",

        inputText: "#303B29",

        navigation: "#303B29",

        navigationText: "#FFFCF3",

        button: "#303B29",

        buttonText: "#FFFCF3",

        maxWidth: "480px",
    },

    /* =====================================
       OPENING INVITATION
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_01.mp4",

        aspectRatio: 9 / 16,

        guestPrefix:
            "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,

            y: 85,

            width: 90,
        },
    },

    /* =====================================
       BACKGROUND MUSIC

       Original start : 00:44
       Original end   : 01:31
       Duration       : 47 seconds

       Audio dipotong secara manual.
       Menggunakan native audio loop.
    ===================================== */

    music: {
        enabled: true,

        src:
            "/assets/audio/terbuang-dalam-waktu.mp3",

        title:
            "Terbuang Dalam Waktu - Barasuara (Peaceful Piano)",

        volume: 0.7,

        loop: true,
    } as MusicConfig,

    /* =====================================
       WEDDING EVENTS
    ===================================== */

    event: {
        akad: {
            enabled: true,

            title: "Akad Nikah",

            date: "Minggu, 10 Januari 2027",

            time: "08.00 WIB",

            venue,

            address,

            mapsUrl,
        },

        reception: {
            enabled: true,

            title: "Resepsi Pernikahan",

            date: "Minggu, 10 Januari 2027",

            time: "11.00 WIB",

            venue,

            address,

            mapsUrl,
        },
    },

    /* =====================================
       DYNAMIC SECTIONS
    ===================================== */

    sections: [
        {
            id: "home",

            label: "Home",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "quote",

            label: "Wedding Quote",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "couple",

            label: "The Bride",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "groom",

            label: "The Groom",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            aspectRatio: 9 / 16,
        },

        /* =====================================
           SAVE THE DATE & COUNTDOWN
        ===================================== */

        {
            id: "event",

            label: "Save the Date",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",

            aspectRatio: 9 / 16,

            overlay: "countdown",

            overlayPosition: {
                x: 50,

                y: 65,

                width: 65,
            },
        },

        /* =====================================
           LOCATION & GOOGLE MAPS
        ===================================== */

        {
            id: "location",

            label: "Lokasi Akad & Resepsi",

            type: "video",

            video: "/assets/videos/IMG_07.mp4",

            aspectRatio: 9 / 16,

            overlay: "maps",

            mapsUrl,

            mapsButtonText: "Lihat Lokasi",

            overlayPosition: {
                x: 50,

                y: 68,

                width: 48,
            },
        },

        /* =====================================
           LOVE STORY PART 1
        ===================================== */

        {
            id: "story",

            label: "Our Love Story",

            type: "video",

            video: "/assets/videos/IMG_08.mp4",

            aspectRatio: 9 / 16,
        },

        /* =====================================
           LOVE STORY PART 2
        ===================================== */

        {
            id: "story-2",

            label: "Our Love Story",

            type: "video",

            video: "/assets/videos/IMG_09.mp4",

            aspectRatio: 9 / 16,
        },

        /* =====================================
           WEDDING GIFT
        ===================================== */

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",

            background,
        },

        /* =====================================
           RSVP & WISHES

           Ditampilkan sesuai rsvp.enabled.
        ===================================== */

        {
            id: "rsvp",

            label: "RSVP & Wishes",

            type: "rsvp",

            background,
        },

        /* =====================================
           CLOSING
        ===================================== */

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_10.mp4",

            aspectRatio: 9 / 16,
        },
    ] as Section[],

    /* =====================================
       PHOTO GALLERY

       Digantikan oleh Love Story.
    ===================================== */

    gallery: [] as string[],

    /* =====================================
       BOTTOM NAVIGATION
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",

                label: "Home",

                icon: "home",
            },

            {
                id: "couple",

                label: "Couple",

                icon: "couple",
            },

            {
                id: "event",

                label: "Event",

                icon: "event",
            },

            {
                id: "location",

                label: "Map",

                icon: "location",
            },

            {
                id: "story",

                label: "Story",

                icon: "story",
            },

            {
                id: "gift",

                label: "Gift",

                icon: "gift",
            },

            {
                id: "rsvp",

                label: "RSVP",

                icon: "rsvp",
            },
        ] as NavigationItem[],

        aliases: {
            quote: "home",

            groom: "couple",

            "story-2": "story",

            closing: "rsvp",
        } as Record<string, string>,
    },

    /* =====================================
       BANK ACCOUNTS
    ===================================== */

    accounts: [
        {
            bank: "BNI",

            number: "0455869936",

            name: "SEPTIAN AINUL QULBY",
        },

        {
            bank: "BNI",

            number: "1494772556",

            name: "LAILATUL AMALIA NUGRAHANI",
        },
    ] as BankAccount[],

    /* =====================================
       WEDDING GIFT
    ===================================== */

    gift: {
        title: "Wedding Gift",

        description:
            "Doa restu Anda merupakan hadiah terindah bagi kami. Namun, apabila Anda ingin memberikan tanda kasih, dapat melalui rekening atau alamat berikut:",

        address:
            "Kediaman Mempelai Wanita, Desa Gembol RT.04/RW.02, Bogorejo, Kab. Blora, Jawa Tengah",

        recipient: "",

        showAddress: true,

        defaultExpanded: false,
    },

    /* =====================================
       RSVP & GOOGLE SPREADSHEET

       RSVP diaktifkan.
       Section dan navigation tersedia.
    ===================================== */

    rsvp: {
        enabled: true,

        apiUrl: "https://script.google.com/macros/s/AKfycby5INE_w65Bz3U0zdD40RlF7CgYoStm5Dvx3ok8WW2nljv5L1UaeTM1QLE5B7hU9ZB2Fw/exec",

        title:
            "Konfirmasi Kehadiran dan Ucapan Doa",

        wishesTitle: "Ucapan Tamu",

        maxGuests: 5,

        submitText: "Kirim",
    },
};
