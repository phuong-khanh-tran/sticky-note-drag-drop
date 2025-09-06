const pastelColors = [
    "#FFD1DC", // pink
    "#FFDAB9", // peach
    "#FFB347", // orange
    "#FFFACD", // yellow
    "#77DD77", // green
    "#AAF0D1", // mint
    "#B0E0E6", // cyan
    "#AEC6CF", // blue
    "#CBAACB", // lavender
    "#E6E6FA", // lilac
    "#F5F5DC", // beige
    "#D3D3D3", // gray
];

export function getRandomColor() {
    const random = Math.floor(Math.random() * (pastelColors.length + 1))
    return pastelColors[random];
}