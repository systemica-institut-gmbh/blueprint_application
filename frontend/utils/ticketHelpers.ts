import * as XLSX from "xlsx";
export function formatDateRange(dates: string[], labelName: string): string {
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
      return "Bearbeitet";
    case "follow_up":
      return "Wiedervorlage";
    case "archived":
      return "Archiviert";
    case "closed":
      return "Geschlossen";
    case "discussion":
      return "Rückgestellt";
    default:
      return ""; // Return null if the value doesn't match any case
  }
}

export function jsonToCSVDownload(jsonData:any) {
  const worksheet = XLSX.utils.json_to_sheet(jsonData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });
  const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "tickets.xlsx"); // Specify the file name
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}