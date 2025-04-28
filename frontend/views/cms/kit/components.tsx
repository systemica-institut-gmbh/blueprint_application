"use client";

import {
  Fragment,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import TextArea from "@blueprint/frontend/components/textArea/textArea";
import { PageJsonItem } from "@blueprint/shared/interfaces/cms/cmsInterface";
import { CMSState } from "@blueprint/shared/interfaces/contextInterface";
import { PencilIcon } from "@blueprint/frontend/components/icons/icons";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import MultiContactBox from "components/multiContactBox/multiContactbox";
import LinkBox from "views/cms/linkBox";
import BannerBox from "views/cms/bannerBox";
import Contact from "views/cms/contact";
import LinkTag from "views/cms/linkTag";
import DownloadBox from "views/cms/downloadBox";
import CredentialBox from "views/cms/credentialBox";
import ContactBox from "views/cms/contactBox";
import Picture from "views/cms/picture";
import List from "views/cms/list";
import Spacer from "views/cms/spacer";
import Widget from "views/cms/widget";
import ContactModel from "views/cms/contact/contactModel";
import LinkTagModel from "views/cms/linkTag/linkTagModel";
import PictureModel from "views/cms/picture/pictureModel";
import SpacerModel from "views/cms/spacer/spacerModel";
import WidgetModel from "views/cms/widget/widgetModel";
import { CMSContext } from "context/cms.context";
import DeleteElement from "../deleteElement";

/**
 * Renders various CMS components and handles their interactions.
 * Provides functionality to add, update, and delete elements.
 */
const KitComponents = () => {
  // State to manage which edit icon should be shown
  const [editIcon, setEditIcon] = useState<number | null>(null);
  // Ref to keep track of the current index for inserting new elements
  const currentIndexRef = useRef<number | null>(null);
  // CMS context to get state and dispatch functions
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {} as CMSState,
    dispatch: () => {},
  };

  // Memoized pageJson from CMS state
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );

  /**
   * Closes the model dialog and resets the index reference.
   */
  const closeModel = useCallback(() => {
    CMSDispatch({
      type: "ELEMENT_MODEL",
      payload: {
        elementModelOpen: false,
        elementModelContent: null,
        clickedEleIndex: 0,
        clickedArrEleIndex: 0,
        tempElement: {},
      },
    });
    currentIndexRef.current = 0;
  }, [CMSDispatch]);

  /**
   * Handles the click event to add a new element based on its type.
   * @param {string} elementType - Type of the element to be added.
   */
  const handleElementClick = useCallback(
    (elementType: string) => {
      let newElement: PageJsonItem | null = null;

      if (["H1", "H2", "H3", "H4", "bodyText"].includes(elementType)) {
        newElement = {
          component: elementType,
          componentObj: {
            title: "",
          },
        };
      } else if (elementType === "linkBox" || elementType === "bannerBox") {
        newElement = {
          component: elementType,
          componentArr: [
            {
              file: "",
              title: "",
              bodyTxt: "",
            },
          ],
        };
      } else if (elementType === "link") {
        newElement = {
          component: elementType,
          componentObj: {
            linkUrl: "",
            linkName: "",
          },
        };
      } else if (elementType === "downloadBox") {
        newElement = {
          component: elementType,
          componentObj: { file: "", fileName: "" },
        };
      } else if (elementType === "contactForm") {
        newElement = {
          component: elementType,
          componentObj: { email: "" },
        };
      } else if (elementType === "credentialBox") {
        newElement = {
          component: elementType,
          componentObj: {
            tagLineHeader: "",
            tagLineHeaderBody: "",
          },
          componentArr: [
            {
              file: "",
              tagLineTitle: "",
              tagLineBody: "",
              tagLineVorname: "",
              tagLineFirma: "",
            },
          ],
        };
      } else if (elementType === "multiContactBox") {
        newElement = {
          component: elementType,
          componentArr: [
            {
              file: "",
              title: "",
              bodyTxt: "",
            },
          ],
          componentObj: {
            email: "",
          },
        };
      } else if (elementType === "contactBox") {
        newElement = {
          component: elementType,
          componentObj: {
            file: "",
            contactVorname: "",
            contactBodyTxt: "",
            contactNumber: "",
            contactForm: "",
          },
        };
      } else if (elementType === "picture") {
        newElement = {
          component: elementType,
          componentObj: {
            file: "",
            pictureAltTxt: "",
            pictureSubTxt: "",
          },
        };
      } else if (elementType === "list") {
        newElement = {
          component: elementType,
          componentArr: [
            {
              listItem: "",
            },
          ],
        };
      } else if (elementType === "spacer") {
        newElement = {
          component: elementType,
          componentObj: {
            height: null,
          },
        };
      } else if (elementType === "widget") {
        newElement = {
          component: elementType,
          componentObj: {
            code: null,
          },
        };
      }

      // Define mappings for element models to be displayed
      if (newElement) {
        const elementModelMappings = {
          contactForm: <ContactModel closeModel={closeModel} />,
          link: <LinkTagModel closeModel={closeModel} />,
          picture: <PictureModel closeModel={closeModel} />,
          spacer: <SpacerModel closeModel={closeModel} />,
          widget: <WidgetModel closeModel={closeModel} />,
        };

        // Show model dialog for specific element types
        if (
          elementType === "contactForm" ||
          elementType === "link" ||
          elementType === "picture" ||
          elementType === "spacer" ||
          elementType === "widget"
        ) {
          let elementModelContent = elementModelMappings[elementType];
          CMSDispatch({
            type: "ELEMENT_MODEL",
            payload: {
              elementModelContent,
              tempElement: newElement,
            },
          });
        } else {
          // Insert the new element at the current index
          if (
            currentIndexRef.current !== null &&
            currentIndexRef.current !== undefined
          ) {
            update.splice(currentIndexRef.current, 0, newElement);
            CMSDispatch({
              type: "PAGE_JSON",
              payload: { pageJson: update },
            });
          }
          closeModel();
        }
      }
    },
    [CMSDispatch, closeModel, update]
  );

  /**
   * Renders a list of clickable elements to add.
   * @returns {React.ReactNode} - The rendered list of elements.
   */
  const elements = useCallback((): React.ReactNode => {
    const renderElement = (elementType: string, label: string) => (
      <p
        key={elementType}
        className={`interFonts text-colorD91A32 text-base font-medium pb-3 cursor-pointer`}
        onClick={() => handleElementClick(elementType)}
      >
        {label}
      </p>
    );

    // Array of element types and their display labels
    const arr = [
      ["H1", "H1 Überschrift"], // first is element indicator and second is display text
      ["H2", "H2 Überschrift"],
      ["H3", "H3 Überschrift"],
      ["H4", "H4 Überschrift"],
      ["bodyText", "Bodytext"],
      ["linkBox", "Link Box"],
      ["bannerBox", "Banner Box"],
      ["contactBox", "Contact Box"],
      ["contactForm", "Contact Form"],
      ["multiContactBox", "Multi Contact Box"],
      ["link", "Link"],
      ["downloadBox", "Download Box"],
      ["credentialBox", "Credential Box"],
      ["picture", "Picture"],
      ["list", "List"],
      ["spacer", "Spacer"],
      ["widget", "Widget"],
    ];
    return (
      <>
        <div className="pt-6">
          {arr.map(([elementType, label]) => renderElement(elementType, label))}
        </div>
        <div className="pt-6">
          <ButtonSecondary
            type="button"
            text="Abbrechen"
            classes="w-28"
            onClick={closeModel}
          />
        </div>
      </>
    );
  }, [closeModel, handleElementClick]);

  /**
   * Adds a new element to the pageJson at the specified index.
   * @param {number} index - Index where the new element will be added.
   * @param {number} value - Determines the type of new component to be added.
   */
  const addElement = (index: number, value: number) => {
    CMSDispatch({
      type: "ELEMENT_MODEL",
      payload: {
        elementModelOpen: true,
        elementModelContent: elements() as JSX.Element,
        clickedEleIndex: index,
      },
    });
    currentIndexRef.current = index;

    // Handle adding new elements for specific types
    if (value === 2 || value === 3 || value === 4) {
      CMSDispatch({
        type: "ELEMENT_MODEL",
        payload: { elementModelOpen: false, elementModelContent: null },
      });
      const update = CMSState?.pageJson ? [...CMSState.pageJson] : [];
      const componentArr = (update[index] as PageJsonItem)?.componentArr || [];

      let newComponent;

      if (value === 2 || value === 3) {
        newComponent =
          value === 2
            ? { file: "", title: "", bodyTxt: "" }
            : {
                file: "",
                tagLineTitle: "",
                tagLineBody: "",
                tagLineVorname: "",
                tagLineFirma: "",
              };
      } else {
        newComponent = { listItem: "" };
      }

      componentArr.push(newComponent);
      update[index] = { ...update[index], componentArr: componentArr };
      CMSDispatch({ type: "PAGE_JSON", payload: { pageJson: update } });
    }
  };

  const buttonComponent = (index: number) => {
    return (
      <ButtonDashed
        text="Bitte klicken, um ein neues Element hinzuzufügen."
        onClick={() => addElement(index, 1)}
        containerClasses={`my-[20px] w-full !py-3`}
        isPencilIconVisible={true}
        pencilIconColor={editIcon === index ? themeColors.colorD91A32 : "#fff"}
        onMouseEnter={() => setEditIcon(index >= 0 ? index : null)}
        onMouseLeave={() => setEditIcon(null)}
      />
    );
  };

  const handleChange = (
    name: string,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    i: number
  ) => {
    const update: PageJsonItem[] = CMSState?.pageJson
      ? [...CMSState.pageJson]
      : [];
    update[i] = {
      ...update[i],
      componentObj: { ...update[i]?.componentObj, [name]: e?.target?.value },
    };
    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  return (
    <>
      {buttonComponent(0)}
      {CMSState?.pageJson &&
        CMSState?.pageJson?.length > 0 &&
        CMSState?.pageJson?.map((item, index) => {
          const componentName = item?.component;
          return (
            <Fragment key={index}>
              {(componentName === "H1" ||
                componentName === "H2" ||
                componentName === "H3" ||
                componentName === "H4" ||
                componentName === "bodyText") && (
                <div className="flex items-center justify-between w-full editicon">
                  <TextArea
                    rows={4}
                    value={item?.componentObj?.title || ""}
                    placeholder={componentName}
                    className={`py-1 ${
                      componentName === "bodyText"
                        ? `text-lg font-normal leading-[30px] text-color707070 sm:w-1/2`
                        : componentName === "H1"
                          ? `text-4xl font-extrabold leading-[44px] text-color0E0E0E xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4`
                          : componentName === "H2"
                            ? `text-C28 font-bold leading-[34px] text-color3C3C3C sm:w-1/2`
                            : componentName === "H3"
                              ? `text-lg font-medium leading-[22px] text-color707070 sm:w-1/2`
                              : componentName === "H4"
                                ? `text-lg font-medium leading-[22px] text-color3C3C3C sm:w-1/2`
                                : ""
                    }`}
                    onChange={(e) => handleChange("title", e, index)}
                  />
                  <div className="flex items-center">
                    <div className="mr-2 edit-svg">
                      <PencilIcon color={themeColors?.colorD91A32} />
                    </div>
                    <DeleteElement item={item} index={index} />
                  </div>
                </div>
              )}
              {componentName === "linkBox" && (
                <LinkBox
                  item={item}
                  index={index}
                  addElement={addElement}
                  closeModel={closeModel}
                />
              )}

              {componentName === "multiContactBox" && (
                <MultiContactBox
                  item={item}
                  index={index}
                  addElement={addElement}
                  closeModel={closeModel}
                />
              )}

              {componentName === "bannerBox" && (
                <BannerBox item={item} index={index} addElement={addElement} />
              )}

              {componentName === "contactForm" && (
                <Contact item={item} index={index} closeModel={closeModel} />
              )}

              {componentName === "link" && (
                <LinkTag item={item} index={index} closeModel={closeModel} />
              )}

              {componentName === "downloadBox" && (
                <DownloadBox item={item} index={index} />
              )}

              {componentName === "credentialBox" && (
                <CredentialBox
                  item={item}
                  index={index}
                  addElement={addElement}
                />
              )}

              {componentName === "contactBox" && (
                <ContactBox item={item} index={index} />
              )}

              {componentName === "picture" && (
                <Picture item={item} index={index} closeModel={closeModel} />
              )}

              {componentName === "list" && (
                <List item={item} index={index} addElement={addElement} />
              )}

              {componentName === "spacer" && (
                <Spacer item={item} index={index} closeModel={closeModel} />
              )}

              {componentName === "widget" && (
                <Widget item={item} index={index} closeModel={closeModel} />
              )}

              {buttonComponent(index + 1)}
            </Fragment>
          );
        })}
    </>
  );
};
export default KitComponents;
