"use client";

import { useContext } from "react";
import {
  ComponentObject,
  LinkTagProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import {
  SettingsIcon,
  PencilIcon,
} from "@blueprint/frontend/components/icons/icons";
import LinkTagComp from "@blueprint/frontend/components/linkTag/linkTag";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { CMSContext } from "context/cms.context";
import LinkTagModel from "./linkTagModel";
import DeleteElement from "../deleteElement";

/**
 * LinkTag component displays a link tag with edit and delete options.
 *
 * @param {LinkTagProps} props - The properties for the LinkTag component.
 * @param {object} props.item - The item containing link tag data.
 * @param {number} props.index - The index of the item in the list.
 * @param {boolean} [props.isEdit=true] - Flag indicating if the component is in edit mode.
 * @param {Function} [props.closeModel] - Function to close the model.
 *
 * @returns {JSX.Element} The rendered LinkTag component.
 */
const LinkTag: React.FC<LinkTagProps> = ({
  item,
  index,
  isEdit = true,
  closeModel,
}) => {
  // Retrieve CMS context state and dispatch
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Extract component object from item and clone pageJson for updates
  const componentObj: ComponentObject = item?.componentObj || {};
  const update: PageJsonItem[] = CMSState?.pageJson
    ? [...CMSState.pageJson]
    : [];

  // Handle change event for text area inputs
  const handleChange = (
    name: string,
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    // Update the componentObj with new values
    update[index] = {
      ...update[index],
      componentObj: { ...update[index].componentObj, [name]: e?.target?.value },
    };
    // Dispatch the updated pageJson to CMS context
    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  // Create a handler function for change events with pre-set name
  const createHandleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) =>
    handleChange(e.target.name, e);

  return (
    <>
      <div className="flex items-center justify-between editicon">
        <LinkTagComp
          data={{
            linkName: componentObj?.linkName,
            linkUrl: item?.componentObj?.linkUrl,
            linkNameHref: item?.componentObj?.linkName,
          }}
          isEdit={isEdit}
          handleChange={createHandleChange}
        />
        {isEdit && (
          <div className="flex items-center gap-2 right-2 top-2 z-10">
            <div className="mr-1 edit-svg">
              <PencilIcon color={themeColors?.colorD91A32} />
            </div>
            <SettingsIcon
              color={
                index !== null &&
                index !== undefined &&
                update[index]?.componentObj?.linkUrl
                  ? themeColors?.color3C3C3C
                  : themeColors?.colorD91A32
              }
              className="cursor-pointer"
              onClick={() => {
                // Dispatch action to open the element model with LinkTagModel content
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: (
                      <LinkTagModel closeModel={closeModel} />
                    ),
                    clickedEleIndex: index !== null ? index : null,
                    tempElement: {},
                  },
                });
              }}
            />
            {/* Render delete button */}
            <DeleteElement item={item} index={index} className="!pl-0" />
          </div>
        )}
      </div>
    </>
  );
};

export default LinkTag;
