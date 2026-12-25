export const COLLISION_DEBUG_COLORS = {
    walls: 0xff3b30,      // Red
    table: 0xffcc00,      // Yellow
    cafe: 0xff9500,       // Orange
    seating: 0xaf52de,    // Purple
    furniture: 0x00c7be   // Teal
};

export const commonRoomCollision = {
    walls: [
        { x: 0, y: 0, w: 500, h: 66, label: 'Wall_Top_Left' },
        { x: 500, y: 0, w: 580, h: 170, label: 'Wall_Top_Main' },
        { x: 1080, y: 0, w: 506, h: 130, label: 'Wall_Top_Right' },
        { x: 0, y: 0, w: 76, h: 500, label: 'Wall_Left_Top' },
        { x: 0, y: 500, w: 80, h: 492, label: 'Wall_Left_Bot' },
        { x: 1510, y: 0, w: 76, h: 992, label: 'Wall_Right' },
        { x: 0, y: 862, w: 620, h: 130, label: 'Wall_Bottom_Left' },
        { x: 960, y: 862, w: 626, h: 130, label: 'Wall_Bottom_Right' },
        { x: 615, y: 788, w: 105, h: 178, label: 'Entrance_Pillar_Left' },
        { x: 850, y: 788, w: 112, h: 178, label: 'Entrance_Pillar_Right' },
        { x: 620, y: 952, w: 340, h: 40, label: 'Entrance_Porch_Bottom' }
    ],
    table: [
        { x: 616, y: 376, w: 348, h: 132, label: 'Birthday_Table' },
        { x: 704, y: 334, w: 46, h: 42, label: 'Table_Stool_Top_L' },
        { x: 822, y: 334, w: 46, h: 42, label: 'Table_Stool_Top_R' },
        { x: 590, y: 412, w: 32, h: 62, label: 'Table_Stool_L' },
        { x: 956, y: 412, w: 34, h: 62, label: 'Table_Stool_R' },
        { x: 674, y: 508, w: 44, h: 52, label: 'Table_Stool_Bot_L' },
        { x: 770, y: 508, w: 44, h: 52, label: 'Table_Stool_Bot_M' },
        { x: 864, y: 508, w: 44, h: 52, label: 'Table_Stool_Bot_R' }
    ],
    cafe: [
        { x: 78, y: 68, w: 356, h: 134, label: 'Cafe_Back_Equipment' },
        { x: 78, y: 256, w: 400, h: 152, label: 'Cafe_Counter_Horiz' },
        { x: 418, y: 202, w: 60, h: 120, label: 'Cafe_Counter_Vert' },
        { x: 358, y: 360, w: 66, h: 65, label: 'Cafe_Chalkboard' }
    ],
    seating: [
        { x: 86, y: 540, w: 98, h: 230, label: 'Sofa_Vert' },
        { x: 86, y: 536, w: 226, h: 106, label: 'Sofa_Horiz' },
        { x: 232, y: 684, w: 164, h: 82, label: 'Coffee_Table' },
        { x: 194, y: 788, w: 54, h: 54, label: 'Lounge_Pouf_Bot_L' },
        { x: 342, y: 784, w: 54, h: 58, label: 'Lounge_Pouf_Bot_R' },
        { x: 444, y: 742, w: 54, h: 58, label: 'Lounge_Pouf_Right' },
        { x: 508, y: 760, w: 74, h: 82, label: 'Lounge_Corner_Plant' }
    ],
    furniture: [
        { x: 508, y: 176, w: 198, h: 92, label: 'Back_Shelf_Left' },
        { x: 715, y: 185, w: 170, h: 63, label: 'Back_Bench_Center' },
        { x: 890, y: 172, w: 180, h: 96, label: 'Back_Shelf_Right' },
        { x: 1137, y: 145, w: 176, h: 180, label: 'Photo_Booth' },
        { x: 1096, y: 262, w: 44, h: 112, label: 'Photo_Balloons' },
        { x: 1144, y: 276, w: 56, h: 94, label: 'Photo_SayCheese' },
        { x: 1232, y: 270, w: 46, h: 86, label: 'Photo_Camera' },
        { x: 1370, y: 124, w: 140, h: 210, label: 'Right_Dresser' },
        { x: 1342, y: 404, w: 130, h: 46, label: 'Round_Table_Wide' },
        { x: 1364, y: 382, w: 82, h: 88, label: 'Round_Table_Core' },
        { x: 1212, y: 440, w: 188, h: 148, label: 'Laptop_Desk' },
        { x: 1400, y: 554, w: 115, h: 224, label: 'Piano' },
        { x: 974, y: 680, w: 290, h: 128, label: 'Gift_Shelf_Main' },
        { x: 1028, y: 808, w: 28, h: 36, label: 'Gift_Shelf_Plant' },
        { x: 1274, y: 736, w: 66, h: 80, label: 'Gift_Nightstand' }
    ]
};

// Foreground occlusion overlays: { key, x, y, sortY }
// Sorted by each object's ground-contact Y so feet-based depth (player.y) occludes naturally.
export const commonRoomOverlays = [
    { key: 'overlay_photo_balloons', x: 1094, y: 205, sortY: 368 },
    { key: 'overlay_photo_saycheese_camera', x: 1142, y: 262, sortY: 368 },
    { key: 'overlay_birthday_table_top_chairs', x: 700, y: 330, sortY: 372 },
    { key: 'overlay_cafe_counter', x: 75, y: 195, sortY: 385 },
    { key: 'overlay_cafe_chalkboard', x: 354, y: 352, sortY: 422 },
    { key: 'overlay_round_table', x: 1330, y: 370, sortY: 460 },
    { key: 'overlay_birthday_table', x: 610, y: 365, sortY: 505 },
    { key: 'overlay_laptop_desk', x: 1205, y: 430, sortY: 545 },
    { key: 'overlay_sofa_horiz_back', x: 80, y: 525, sortY: 635 },
    { key: 'overlay_coffee_table', x: 225, y: 675, sortY: 750 },
    { key: 'overlay_sofa_vert_arm', x: 80, y: 645, sortY: 770 },
    { key: 'overlay_gift_shelves', x: 970, y: 625, sortY: 790 },
    { key: 'overlay_lounge_pouf_right', x: 436, y: 736, sortY: 830 },
    { key: 'overlay_lounge_pouf_bot_l', x: 188, y: 784, sortY: 840 },
    { key: 'overlay_lounge_pouf_bot_r', x: 336, y: 780, sortY: 840 },
    { key: 'overlay_entrance_pillar_left', x: 608, y: 778, sortY: 945 },
    { key: 'overlay_entrance_pillar_right', x: 842, y: 778, sortY: 945 }
];
