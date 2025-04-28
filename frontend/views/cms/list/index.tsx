"use client";

import { useContext } from "react";
import { PencilIcon } from "@blueprint/frontend/components/icons/icons";
import TextArea from "@blueprint/frontend/components/textArea/textArea";
import {
  ListProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { CMSContext } from "context/cms.context";
import DeleteElement from "../deleteElement";

/**
 * List component renders a list of items with edit functionality.
 *
 * @param {ListProps} props - The properties for the List component.
 * @param {object} props.item - The item containing the list data.
 * @param {number} props.index - The index of the item in the list.
 * @param {boolean} [props.isEdit=true] - Flag indicating if the component is in edit mode.
 * @param {Function} [props.addElement] - Function to add a new list element.
 *
 * @returns {JSX.Element} The rendered List component.
 */
const List: React.FC<ListProps> = ({
  item,
  index,
  isEdit = true,
  addElement,
}) => {
  // Retrieve CMS context state and dispatch
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Get the component array from the item
  const componentArr = item?.componentArr || [];
  // Clone pageJson for updates
  const update: PageJsonItem[] = CMSState?.pageJson
    ? [...CMSState.pageJson]
    : [];
  // Get the component array for the current item
  const updateComponentArr =
    (update[index] as PageJsonItem)?.componentArr || [];

  // Handle change in list item value
  const handleChange = (name: string, value: string, i: number) => {
    updateComponentArr[i] = {
      ...updateComponentArr[i],
      [name]: value,
    };
    update[index] = {
      ...update[index],
      componentArr: updateComponentArr,
    };
    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  return (
    <>
      {componentArr.length > 0 && (
        <>
          <ul className="custom-ul">
            {componentArr?.map((row, itemIndex) => (
              <li key={itemIndex} className="custom-li">
                <div className="flex items-center justify-between editicon">
                  {isEdit ? (
                    <TextArea
                      rows={2}
                      value={row?.listItem || ""}
                      placeholder="List Item"
                      className={`text-lg font-normal text-color707070 leading-[30px] sm:w-1/2`}
                      onChange={(e) =>
                        handleChange("listItem", e?.target?.value, itemIndex)
                      }
                    />
                  ) : (
                    <div>
                      <p
                        className={`interFonts text-lg font-normal text-color707070 leading-[30px]  outline-none w-full sm:w-1/2`}
                      >
                        {row?.listItem}
                      </p>
                    </div>
                  )}
                  {isEdit && (
                    <div className="flex items-center">
                      <div className="mr-2 edit-svg">
                        <PencilIcon color={themeColors?.colorD91A32} />
                      </div>
                      <DeleteElement
                        item={item}
                        index={index}
                        itemIndex={itemIndex}
                        className="!pl-0"
                      />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {isEdit && (
            <div
              className={`pt-4 font-normal text-base interFonts text-color707070 items-center justify-center hover:bg-white cursor-pointer`}
              onClick={() => {
                addElement && addElement(index, 4);
              }}
            >
              Bitte klicken, um ein neues Element hinzuzufügen.
            </div>
          )}
        </>
      )}
    </>
  );
};

export default List;
