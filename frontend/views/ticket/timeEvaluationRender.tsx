"use client";

import React from "react";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import PrimaryDropdownSelect from "@blueprint/frontend/components/filterButton/filterButton";
import OutsideClickHandler from "@blueprint/frontend/components/outsideClickHandler/outsideClickHandler";
import CustomAutoComplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import DateRangePicker from "@blueprint/frontend/components/datePicker/dateRangePicker";
import Chip from "@blueprint/frontend/components/chip/chip";
import RadioButtonGroup from "@blueprint/frontend/components/radioGroup/radioGroup";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { DownloadIconWithoutSideBorder } from "@blueprint/frontend/components/icons/icons";
import {
  TimeEvaluationRenderProps,
  FilterOptions,
} from "@blueprint/shared/interfaces/ticket/ticketInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import CustomDropdown from "views/ticket/customDropdown";

export const TimeEvaluationRender: React.FC<TimeEvaluationRenderProps> = ({
  ids,
  ticketProperties,
  categories,
  userAndAnonUsers,
  searchByDate,
  filterOptions,
  duration,
  showOptions,
  openPersonSelect,
  handleCategorySelect,
  handleDeleteFilterOptions,
  handleDateChange,
  toggleOptions,
  exportTickets,
  handleDurationChange,
  handleCustomDurationChange,
  handlePersonSelect,
  handleOutsideClick,
  setSearchQueryPerson,
  setFilterOptions,
  setSearchPerson,
  searchPerson,
  AuthState,
  radioref,
  durationRanges,
  handleClickOutsideDauer,
  setOpenPersonSelect,
}) => {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <AppBreadcrumbs
          breadcrumbs={[{ href: "time-evaluation", text: "Zeitauswertung" }]}
        />
        <div className="flex flex-col space-y-8">
          <p
            className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
          >
            Zeitauswertung
          </p>
          <div className="bg-colorF3F3F3 text-lg p-4">
            <h6 className="font-bold">Hinweis</h6>
            <p className="text-color707070 mt-3">
              Die Zeitauswertung kann entsprechend der nachfolgenden Bedingungen
              konfiguriert und anschliessend als .xlsx Dokument heruntergeladen
              werden.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-4">
              {ids &&
                ticketProperties.map((ticketProperty, index) => (
                  <PrimaryDropdownSelect
                    key={index}
                    value=""
                    label={ticketProperty._id}
                    filterButtonDesignProps={{ paddingVertical: "12px" }}
                    onChange={(e) => {
                      const selectedValue = e.target.value;
                      setFilterOptions((prev: FilterOptions) => ({
                        ...prev,
                        [ticketProperty._id]: prev[ticketProperty._id]
                          ? [
                              ...prev[ticketProperty._id],
                              `${ticketProperty._id} ${selectedValue}`,
                            ]
                          : [`${ticketProperty._id} ${selectedValue}`],
                      }));
                    }}
                    options={ids
                      .filter((d: any) => d.idName === ticketProperty.value)
                      .map((id: any) => ({
                        label: id.idValue,
                        value: id.idValue,
                      }))}
                  />
                ))}

              <PrimaryDropdownSelect
                value=""
                label="Kategorien"
                filterButtonDesignProps={{ paddingVertical: "12px" }}
                onChange={(e) => {
                  const selectedOption = categories.find(
                    (cat) => cat.value === e.target.value
                  );
                  if (selectedOption) {
                    handleCategorySelect(
                      selectedOption.value,
                      selectedOption.label
                    );
                  }
                }}
                options={categories}
              />
              <div className="w-full md:w-fit">
                <div className="h-fit relative">
                  <OutsideClickHandler onOutsideClick={handleOutsideClick}>
                    <CustomDropdown
                      paddingTop="pt-[12px]"
                      rotate={openPersonSelect ? "rotate-180" : "rotate-0"}
                      onClick={handlePersonSelect}
                      label="Personen"
                    />
                    {openPersonSelect && (
                      <div className="absolute top-[100%] left-0 w-[350px] z-10 bg-white">
                        <CustomAutoComplete
                          options={
                            searchPerson
                              ? userAndAnonUsers
                              : [
                                  {
                                    label: AuthState.userData?.email,
                                    value: AuthState.userData?._id,
                                    userDetails: {
                                      nachname: AuthState.userData?.nachname,
                                      vorname: AuthState.userData?.vorname,
                                      logo: AuthState.userData?.logo,
                                    },
                                  },
                                ]
                          }
                          onChange={(e, value: any) => {
                            setSearchQueryPerson(value?.label);
                            setFilterOptions((prev: any) => ({
                              ...prev,
                              person: prev.person
                                ? [...prev.person, value?.label]
                                : [value?.label],
                            }));

                            setOpenPersonSelect(false);
                            setSearchPerson("");
                          }}
                          onInputChange={(e, value: any) => {
                            setSearchPerson(value);
                          }}
                          searchData={setSearchPerson}
                        />
                      </div>
                    )}
                  </OutsideClickHandler>
                </div>
              </div>

              <div className="w-full md:w-fit">
                <div className="h-[48px]">
                  <DateRangePicker
                    paddingTop="pt-[12px]"
                    styleData={{
                      backgroundColor: "rgba(217, 26, 50, 0.1)",
                      textColor: themeColors.colorD91A32,
                    }}
                    label="Datumsbereich"
                    name="Suche"
                    onDateChange={handleDateChange}
                    value={searchByDate}
                    offsetY={-11}
                    containerHeight={"0"}
                    calendarPosition="bottom-left"
                    className="no-border-radius"
                  />
                </div>
              </div>
              <div className="w-full md:w-fit">
                <div className="h-fit md:max-w-[89px]">
                  <OutsideClickHandler onOutsideClick={handleClickOutsideDauer}>
                    <CustomDropdown
                      paddingTop="pt-[12px]"
                      rotate={showOptions ? "rotate-180" : "rotate-0"}
                      isJustifyBetween
                      onClick={toggleOptions}
                      label="Dauer"
                    />
                    <div style={{ position: "relative" }}>
                      {showOptions && (
                        <div
                          ref={radioref as React.LegacyRef<HTMLDivElement>}
                          className="absolute top-full left-0 z-10 shadow-2xl bg-white py-2"
                        >
                          <RadioButtonGroup
                            label=""
                            options={durationRanges}
                            value={duration}
                            onChange={handleDurationChange}
                            errorMessage={""}
                          />
                          {duration.includes("custom") && (
                            <TextInput
                              label="Bis zu"
                              type="number"
                              variant="outlined"
                              className="ml-[18px]"
                              onChange={handleCustomDurationChange}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  width: "100px",
                                  "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                                    {
                                      border: `2px solid ${themeColors.FilledInputBorderBottomColor}`,
                                    },
                                },
                              }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </OutsideClickHandler>
                </div>
              </div>
            </div>
            <div className="relative">
              {Object.keys(filterOptions).length ? (
                <div className="fabsolute top-0 flex mt-4 flex-wrap gap-4">
                  {Object.entries(filterOptions).flatMap(([key, values]) =>
                    values.map((value, i) => (
                      <Chip
                        key={`${key}-${i}`}
                        label={value}
                        onDelete={() => handleDeleteFilterOptions(key, value)}
                      />
                    ))
                  )}
                </div>
              ) : (
                <div className="h-8 mt-4"></div>
              )}
            </div>
          </div>
          <button
            className="flex space-x-3 w-full md:w-fit items-center"
            onClick={exportTickets}
          >
            <span>
              <DownloadIconWithoutSideBorder
                width="32"
                height="32"
                color={themeColors.colorD91A32}
              />
            </span>
            <h3 className="font-medium text-colorD91A32">
              Zeitauswertung exportieren
            </h3>
          </button>
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};
