const pastelColors = [
    "#FFFA65",
    "#FF9AA2",
    "#FFB7B2",
    "#FFDAC1",
    "#E2F0CB",
    "#B5EAD7",
    "#C7CEEA"
];

export function getRandomColor() {
    const random = Math.floor(Math.random() * pastelColors.length)
    return pastelColors[random];
}