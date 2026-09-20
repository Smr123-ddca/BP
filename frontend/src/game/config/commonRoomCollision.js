export const commonRoomCollision = {
    // Basic boundaries [x, y, width, height]
    walls: [
        { x: 0, y: 0, w: 1586, h: 220, label: 'Wall_Top' },
        { x: 0, y: 220, w: 160, h: 772, label: 'Wall_Left' },
        { x: 1360, y: 220, w: 226, h: 772, label: 'Wall_Right' },
        { x: 160, y: 880, w: 460, h: 112, label: 'Wall_Bottom_Left' },
        { x: 920, y: 880, w: 440, h: 112, label: 'Wall_Bottom_Right' }
    ],
    furniture: [
        // x, y represents top-left coordinate of the block
        { x: 160, y: 560, w: 320, h: 220, label: 'Cafe' },
        { x: 670, y: 460, w: 220, h: 120, label: 'Cake_Table' },
        { x: 860, y: 220, w: 180, h: 140, label: 'Photo_Booth' },
        { x: 1100, y: 250, w: 260, h: 200, label: 'Lounge' },
        { x: 1150, y: 550, w: 210, h: 150, label: 'Gifts' },
        { x: 920, y: 800, w: 150, h: 80, label: 'Bottom_Display_Right' },
        { x: 420, y: 800, w: 200, h: 80, label: 'Bottom_Display_Left' }
    ]
};
