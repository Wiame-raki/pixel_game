// ─── Level Data & Dialogue Banks ────────────────────────────────

export interface PlatformData {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface LadderData {
    x: number;
    y: number;
    height: number;
}

export interface MilestoneData {
    id: number;
    name: string;
    setting: string;
    colors: {
        bg: number;
        platform: number;
        accent: number;
        sky: number;
    };
    platforms: PlatformData[];
    ladders: LadderData[];
    bossPosition: { x: number; y: number };
    princessPosition: { x: number; y: number };
    playerStart: { x: number; y: number };
    projectileColor: number;
    projectileName: string;
    dialogues: string[];
    timerSeconds: number;
    parallax: {
        layer1Color: number;
        layer2Color: number;
    };
}

export const MILESTONES: MilestoneData[] = [
    // ─── M1: The Grand Museum ──────────────────────────────────────
    {
        id: 1,
        name: 'The Grand Museum',
        setting: 'Museum',
        colors: {
            bg: 0x1a0a0a,
            platform: 0xf2f2f2,
            accent: 0xffd700,
            sky: 0x2a1520,
        },
        platforms: [
            // Ground level
            { x: 0, y: 568, width: 800, height: 32 },
            // Level 1
            { x: 600, y: 470, width: 200, height: 16 },
            { x: 300, y: 470, width: 200, height: 16 },
            { x: 0, y: 470, width: 200, height: 16 },
            // Level 2
            { x: 0, y: 370, width: 200, height: 16 },
            { x: 300, y: 370, width: 200, height: 16 },
            { x: 600, y: 370, width: 200, height: 16 },
            // Level 3
            { x: 600, y: 270, width: 200, height: 16 },
            { x: 300, y: 270, width: 200, height: 16 },
            { x: 0, y: 270, width: 200, height: 16 },
            // Level 4
            { x: 0, y: 170, width: 200, height: 16 },
            { x: 300, y: 170, width: 200, height: 16 },
            { x: 600, y: 170, width: 200, height: 16 },
            // Top balcony
            { x: 200, y: 80, width: 400, height: 16 },
        ],
        ladders: [
            { x: 180, y: 460, height: 108 },
            { x: 620, y: 360, height: 110 },
            { x: 180, y: 260, height: 110 },
            { x: 620, y: 160, height: 110 },
            { x: 400, y: 70, height: 100 },
        ],
        bossPosition: { x: 200, y: 50 },
        princessPosition: { x: 500, y: 50 },
        playerStart: { x: 100, y: 530 },
        projectileColor: 0xc0c0c0,
        projectileName: 'Stone Bust',
        dialogues: [
            "You're the best!",
            'My hero!',
            'I knew you\'d save me!',
            "Let's go!",
            "You're so brave! Did you see the T-Rex?",
        ],
        timerSeconds: 60,
        parallax: {
            layer1Color: 0x3d1f00,
            layer2Color: 0x1a0a05,
        },
    },

    // ─── M2: The Whispering Forest ─────────────────────────────────
    {
        id: 2,
        name: 'The Whispering Forest',
        setting: 'Forest',
        colors: {
            bg: 0x1a2a1a,
            platform: 0x5c4033,
            accent: 0x4a7856,
            sky: 0x0d1a0d,
        },
        platforms: [
            // Ground
            { x: 0, y: 568, width: 800, height: 32 },
            // Level 1 — zigzag
            { x: 50, y: 475, width: 180, height: 16 },
            { x: 350, y: 450, width: 180, height: 16 },
            { x: 620, y: 475, width: 180, height: 16 },
            // Level 2
            { x: 600, y: 370, width: 200, height: 16 },
            { x: 280, y: 350, width: 200, height: 16 },
            { x: 0, y: 370, width: 200, height: 16 },
            // Level 3
            { x: 50, y: 260, width: 180, height: 16 },
            { x: 350, y: 240, width: 180, height: 16 },
            { x: 620, y: 260, width: 180, height: 16 },
            // Level 4
            { x: 0, y: 160, width: 200, height: 16 },
            { x: 300, y: 150, width: 200, height: 16 },
            { x: 600, y: 160, width: 200, height: 16 },
            // Top
            { x: 200, y: 70, width: 400, height: 16 },
        ],
        ladders: [
            { x: 210, y: 440, height: 110 },
            { x: 620, y: 360, height: 115 },
            { x: 210, y: 230, height: 120 },
            { x: 620, y: 150, height: 110 },
            { x: 400, y: 60, height: 90 },
        ],
        bossPosition: { x: 220, y: 40 },
        princessPosition: { x: 500, y: 40 },
        playerStart: { x: 100, y: 530 },
        projectileColor: 0x8b6914,
        projectileName: 'Spiked Acorn',
        dialogues: [
            "You're the best!",
            'My hero!',
            'I knew you\'d save me!',
            "Let's go!",
            'Ugh, my hair is a mess! Take me home!',
        ],
        timerSeconds: 60,
        parallax: {
            layer1Color: 0x2a4a2a,
            layer2Color: 0x0a1a0a,
        },
    },

    // ─── M3: The Neon Zootopia ─────────────────────────────────────
    {
        id: 3,
        name: 'The Neon Zootopia',
        setting: 'Zootopia',
        colors: {
            bg: 0x0f0f1a,
            platform: 0x2f2f2f,
            accent: 0xff00ff,
            sky: 0x050510,
        },
        platforms: [
            // Ground
            { x: 0, y: 568, width: 800, height: 32 },
            // Level 1
            { x: 0, y: 480, width: 160, height: 16 },
            { x: 220, y: 460, width: 160, height: 16 },
            { x: 440, y: 480, width: 160, height: 16 },
            { x: 640, y: 460, width: 160, height: 16 },
            // Level 2
            { x: 640, y: 370, width: 160, height: 16 },
            { x: 420, y: 360, width: 160, height: 16 },
            { x: 200, y: 370, width: 160, height: 16 },
            { x: 0, y: 360, width: 160, height: 16 },
            // Level 3
            { x: 0, y: 260, width: 160, height: 16 },
            { x: 240, y: 250, width: 160, height: 16 },
            { x: 460, y: 260, width: 160, height: 16 },
            { x: 650, y: 250, width: 160, height: 16 },
            // Level 4
            { x: 600, y: 160, width: 200, height: 16 },
            { x: 300, y: 150, width: 200, height: 16 },
            { x: 0, y: 160, width: 200, height: 16 },
            // Top
            { x: 200, y: 70, width: 400, height: 16 },
        ],
        ladders: [
            { x: 140, y: 450, height: 110 },
            { x: 660, y: 360, height: 100 },
            { x: 140, y: 240, height: 120 },
            { x: 660, y: 150, height: 100 },
            { x: 400, y: 60, height: 90 },
        ],
        bossPosition: { x: 230, y: 40 },
        princessPosition: { x: 500, y: 40 },
        playerStart: { x: 100, y: 530 },
        projectileColor: 0x00ffff,
        projectileName: 'Data Cube',
        dialogues: [
            'I love you!',
            'When are you gonna propose? 💍',
            'Is that a ring in your pocket?',
            'Finally! Also... when are you gonna propose? 💍',
        ],
        timerSeconds: 80,
        parallax: {
            layer1Color: 0x1a0033,
            layer2Color: 0x050010,
        },
    },
];
