import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { useState } from "react";
import { themeColors } from "constants/colorCodes";
import * as XLSX from 'xlsx';
const TimeEvaluation = () => {
  const [data, setData] = useState("");
  const jsonData = [
    { name: 'John Doe', age: 30, email: 'john@example.com' },
    { name: 'Jane Smith', age: 25, email: 'jane@example.com' },
  ];
  function handleDownload() {
    const worksheet = XLSX.utils.json_to_sheet(jsonData);

    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Append the worksheet to the workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');

    // Generate a binary string representation of the workbook
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

    // Create a Blob from the buffer and create a link to download
    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'data.xlsx'); // Specify the file name
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "time-evaluation", text: "Zeitauswertung" }]} />
        <div className="flex flex-col space-y-8">
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}>Zeitauswertung</p>
          <div className="bg-colorF3F3F3 text-lg p-4">
            <h6 className="font-bold">Hinweis</h6>
            <p className="text-color707070 mt-3">
              Die Zeitauswertung kann entsprechend der nachfolgenden Bedingungen konfiguriert und anschliessend als
              .xlsx Dokument heruntergeladen werden.
            </p>
          </div>
          <div className="grid grid-cols-12 space-x-4">
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              value={data}
              label="ID1"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className=""
              value={data}
              label="ID2"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className=""
              value={data}
              label="ID3"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className="col-span-2"
              value={data}
              label="Kate
                        orien"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className="col-span-2"
              value={data}
              label="Pers
                        nen"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className="col-span-2"
              value={data}
              label="Datu
                        sbereich"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className="col-span-2"
              value={data}
              label="Daue
                        "
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            />
          </div>
          <button className="flex space-x-3 items-center" onClick={handleDownload}>
            <span>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16 4V23"
                  stroke={themeColors.colorD91A32}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 13.999L16 22.999L25 13.999"
                  stroke="#D91A32"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M5 27H27"
                  stroke={themeColors.colorD91A32}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="font-medium text-colorD91A32">Zeitauswertung exportieren</h3>
          </button>
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default TimeEvaluation;
