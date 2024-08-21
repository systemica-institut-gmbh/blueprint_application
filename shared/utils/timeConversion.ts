export const msToHours = (ms: number) => {
    const seconds = Math.floor((ms / 1000) % 60).toString();
    const minutes = Math.floor((ms / (1000 * 60)) % 60).toString();
    const hours = Math.floor((ms / (1000 * 60 * 60)) % 24).toString();

    return `${hours?.length === 1 ? `0${hours}` : hours}:${minutes?.length === 1 ? `0${minutes}` : minutes}:${seconds?.length === 1 ? `0${seconds}` : seconds}`;
}
export const convertToMilliseconds = (time: string) => {
    const timeParts = time.match(/(\d+h)?\s*(\d+m)?\s*(\d+s)?/);
    if (!timeParts) return '';
    const hours = timeParts[1] ? parseInt(timeParts[1]) : 0;
    const minutes = timeParts[2] ? parseInt(timeParts[2]) : 0;
    const seconds = timeParts[3] ? parseInt(timeParts[3]) : 0;
  
    const milliseconds = (hours * 60 * 60 * 1000) + (minutes * 60 * 1000) + (seconds * 1000);
    return milliseconds;
  }
  