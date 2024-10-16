export function formatDateRange(dates: string[], labelName: string): string {
  // Helper function to format a single date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = String(date.getFullYear()).slice(2); // Get last two digits of the year
    return `${day}.${month}.${year}`;
  };

  const startDate = formatDate(dates[0]);
  const endDate = formatDate(dates[1]);

  return `${labelName} zwischen ${startDate} - ${endDate}`;
}


export function getGermanWord(value: string) {
  switch (value) {
    case "open":
      return "Offen";
    case "in_progress":
      return "In Bearbeitung";
    case "follow_up":
      return "Follow-up";
    case "archived":
      return "Archiviert";
    case "closed":
      return "Geschlossen";
    case "discussion":
      return "Zur Besprechung";
    default:
      return ""; // Return null if the value doesn't match any case
  }
}