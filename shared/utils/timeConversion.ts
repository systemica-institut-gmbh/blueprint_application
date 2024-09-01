export const msToHours = (ms: number) => {
    const seconds = Math.floor((ms / 1000) % 60).toString();
    const minutes = Math.floor((ms / (1000 * 60)) % 60).toString();
    const hours = Math.floor((ms / (1000 * 60 * 60)) % 24).toString();

    //return `${hours?.length === 1 ? `0${hours}` : hours}:${minutes?.length === 1 ? `0${minutes}` : minutes}:${seconds?.length === 1 ? `0${seconds}` : seconds}`;
    return `${hours?.length === 1 ? `0${hours}` : hours}:${minutes?.length === 1 ? `0${minutes}` : minutes} hrs`;
}
export const convertToMilliseconds = (time: string): number => {
    // Match HH:mm format
    const timeParts = time.match(/(\d{1,2}):(\d{2})/);
    if (!timeParts) return 0; // Return 0 if the format doesn't match

    // Extract hours and minutes from the time string
    const hours = parseInt(timeParts[1], 10) || 0;
    const minutes = parseInt(timeParts[2], 10) || 0;

    // Convert hours and minutes to milliseconds
    const milliseconds = (hours * 60 * 60 * 1000) + (minutes * 60 * 1000);

    return milliseconds;
};

  