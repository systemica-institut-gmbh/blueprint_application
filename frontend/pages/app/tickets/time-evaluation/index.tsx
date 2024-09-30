import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { useCallback, useContext, useEffect, useState } from "react";
import { themeColors } from "constants/colorCodes";
import * as XLSX from "xlsx";
import { getTicketCategories, getTicketId } from "services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import DateRangePicker from "@blueprint/frontend/components/dateRangePicker/dateRangePicker";
import CustomDropdown from "views/ticket/CustomDropdown";
import OutsideClickHandler from "components/outsideClickHandler/outsideClickHandler";
import CustomizedAutocomplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import { getAllUserAndAnonUsers } from "services/user/userService";
import { AuthContext } from "context/auth.context";
const TimeEvaluation = () => {
  const [data, setData] = useState("");
  const [categories, setCategories] = useState<{ label: string; value: string }[]>([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [categoryValue, setCategoryValue] = useState("");
  const [searchByDate, setSearchByDate] = useState<string[]>([]);
  const [openPersonSelect, setOpenPersonSelect] = useState(false);
  const [searchPerson, setSearchPerson] = useState("");
  const [userAndAnonUsers, setUserAndAnonUsers] = useState<{ label: string; value: string }[]>([]);
  const [searchQueryPerson, setSearchQueryPerson] = useState<string>("");
  const [ids, setIds] = useState([]);
  const [id1Value, setId1Value] = useState("")
  const [id2Value, setId2Value] = useState("")
  const [id3Value, setId3Value] = useState("")

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };

  const jsonData = [
    { name: "John Doe", age: 30, email: "john@example.com" },
    { name: "Jane Smith", age: 25, email: "jane@example.com" },
  ];
  function handleDownload() {
    const worksheet = XLSX.utils.json_to_sheet(jsonData);

    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Append the worksheet to the workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");

    // Generate a binary string representation of the workbook
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });

    // Create a Blob from the buffer and create a link to download
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "data.xlsx"); // Specify the file name
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // ! fetch data
  const fetchCategoryData = useCallback(async (pagenum: number = 1) => {
    try {
      const response = await getTicketCategories(pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, "");
      const responseData = response?.data?.data;

      if (response?.status === 200) {
        setCategories(
          responseData?.list?.map((category: { name: string; _id: string }) => ({
            label: category.name,
            value: category._id,
          }))
        );
        setPage({
          pagenum: responseData?.page,
          total: responseData?.totalCount,
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }, []);

    useEffect(() => {
      fetchCategoryData();
    }, [fetchCategoryData]);

  const handleDateChange = (dateRange: [string | null, string | null]) => {
    const [startDate, endDate] = dateRange;
    const validDateRange: string[] = [startDate, endDate].filter((date): date is string => date !== null);
    if (validDateRange.length === 2) {
      setSearchByDate(validDateRange);
    }
  };

  const handlePersonSelect = () => {
    setOpenPersonSelect((prev) => !prev);
  };

  const handleOutsideClick = () => {
    setOpenPersonSelect(false);
    setSearchPerson("");
  };

  useEffect(() => {
    const fetchUserAndAnonUsersData = async () => {
      // Dispatch an action to reset authentication state
      try {
        const response = await getAllUserAndAnonUsers();
        setUserAndAnonUsers(
          response?.data?.data.map((item: { email: string; _id: string }) => ({
            label: item?.email,
            value: item?._id,
          })) as any[]
        );
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };

    fetchUserAndAnonUsersData();
  }, []);

  useEffect(() => {
    const fetchTicketIds = async () => {
      // Dispatch an action to reset authentication state
      try {
        const response = await getTicketId();
        setIds(response?.data?.data);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };

    fetchTicketIds();
  }, []);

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
          <div className="grid grid-cols-12 gap-4">
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              value={id1Value}
              label="ID1"
              onChange={(e) => setId1Value(e.target.value)}
              options={ids
                .filter((d: any) => d.idName === "ID1")
                .map((id: any) => ({ label: id.idValue, value: id.idValue }))}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className=""
              value={id2Value}
              label="ID2"
              onChange={(e) => setId2Value(e.target.value)}
              options={ids
                .filter((d: any) => d.idName === "ID2")
                .map((id: any) => ({ label: id.idValue, value: id.idValue }))}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className=""
              value={id3Value}
              label="ID3"
              onChange={(e) => setId3Value(e.target.value)}
              options={ids
                .filter((d: any) => d.idName === "ID3")
                .map((id: any) => ({ label: id.idValue, value: id.idValue }))}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className="col-span-2"
              value={categoryValue}
              label="Kateorien"
              onChange={(e) => setCategoryValue(e.target.value)}
              options={categories}
            />
            {/* <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className="col-span-2"
              value={data}
              label="Personen"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            /> */}
            {/* <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className="col-span-2"
              value={data}
              label="Datusbereich"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            />
            <Dropdown
              secondarySelect={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
              className="col-span-2"
              value={data}
              label="Daue"
              onChange={() => console.log("")}
              options={[{ label: "data", value: "pata" }]}
            /> */}
            <div className="col-span-2">
              <DateRangePicker
                styleData={{ backgroundColor: "rgba(217, 26, 50, 0.1)", textColor: themeColors.colorD91A32 }}
                label="Erstelldatum"
                name="Suche"
                onDateChange={handleDateChange}
              />
            </div>
            <div className="h-full col-span-2 relative">
              <CustomDropdown onClick={handlePersonSelect} label="Personen" />
              {openPersonSelect && (
                <OutsideClickHandler onOutsideClick={handleOutsideClick}>
                  <div className="absolute top-[107%] left-0 w-[350px] z-10 bg-white">
                    <CustomizedAutocomplete
                      options={
                        searchPerson
                          ? userAndAnonUsers
                          : [{ label: AuthState.userData?.email, value: AuthState.userData?.email }]
                      }
                      onChange={(e, value: any) => {
                        setSearchQueryPerson(value?.label);
                        setOpenPersonSelect(false);
                        setSearchPerson("");
                      }}
                      onInputChange={(e, value: any) => {
                        setSearchPerson(value);
                      }}
                    />
                  </div>
                </OutsideClickHandler>
              )}
            </div>
          </div>
          <button className="flex space-x-3 w-fit items-center" onClick={handleDownload}>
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
