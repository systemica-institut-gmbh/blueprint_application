export interface TimeRangeData {
    startDate?: string; // Optional start date in YYYY-MM-DD format
    startTime?: string; // Optional start time in HH:mm format
    endDate?: string; // Optional end date in YYYY-MM-DD format
    endTime?: string; // Optional end time in HH:mm format
}

export interface ServiceObject { _id: string, serviceTitle: string }

export interface Events {
    date: string;
    startTime: string;
    endTime: string;
    color: "Primary" | "Secondary" | "Success" | "Warning" | "Error" | "Info";
    text: string | React.ReactNode;
    _id?: string;
    services?: string[] | null;
    token?: string
}