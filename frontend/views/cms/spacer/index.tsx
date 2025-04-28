"use client";

import { useContext } from "react";
import { SpacerProps } from "@blueprint/shared/interfaces/cms/cmsInterface";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { CMSContext } from "context/cms.context";
import SpacerModel from "./spacerModel";
import DeleteElement from "../deleteElement";

/**
 * `Spacer` component renders a spacer with optional editing controls.
 * It displays the spacer with a configurable height and provides edit and delete options if `isEdit` is true.
 *
 * @param {SpacerProps} props - The properties passed to the component.
 * @param {object} props.item - The item object containing spacer details.
 * @param {number} props.index - The index of the item in the list.
 * @param {boolean} [props.isEdit=true] - Flag to determine if edit controls should be shown.
 * @param {function} [props.closeModel] - Function to close the model.
 */
const Spacer: React.FC<SpacerProps> = ({
  item,
  index,
  isEdit = true,
  closeModel,
}) => {
  // Retrieve CMS dispatch function from context
  const { dispatch: CMSDispatch } = useContext(CMSContext) || {
    dispatch: () => {},
  };

  return (
    <>
      <div className="flex items-center justify-between">
        {/* Render the spacer with a height from the item object */}
        <div
          style={{
            height: `${item?.componentObj?.height || "20"}px`,
          }}
        ></div>
        {/* Conditionally render edit controls if `isEdit` is true */}
        {isEdit && (
          <div className="flex items-center gap-2 right-2 top-2 z-10">
            {/* Settings icon for opening the spacer model */}
            <SettingsIcon
              color={themeColors?.color3C3C3C}
              onClick={() => {
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: (
                      <SpacerModel closeModel={closeModel} />
                    ),
                    clickedEleIndex: index !== null ? index : null,
                    tempElement: {},
                  },
                });
              }}
              className="cursor-pointer"
            />
            <DeleteElement item={item} index={index} className="!pl-0" />
            {/* Delete element button */}
          </div>
        )}
      </div>
    </>
  );
};

export default Spacer;
