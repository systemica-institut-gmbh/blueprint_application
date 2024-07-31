import { useContext } from "react";
import Link from "next/link";
import { ComponentObject, LinkTagProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import { themeColors } from "constants/colorCodes";
import DeleteElement from "views/cms/deleteElement";
import TextArea from "@blueprint/frontend/components/textArea/textArea";
import { SettingsIcon, ChevronIcon, PencilIcon } from "@blueprint/frontend/components/icons/icons";
import LinkTagModel from "./linkTagModel";

const LinkTag: React.FC<LinkTagProps> = ({ item, index, isEdit = true, closeModel }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const componentObj: ComponentObject = item?.componentObj || {};
  const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];

  const handleChange = (name: string, e: React.ChangeEvent<HTMLTextAreaElement>) => {
    update[index] = {
      ...update[index],
      componentObj: { ...update[index].componentObj, [name]: e?.target?.value },
    };
    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  return (
    <>
      <div className="flex items-center justify-between editicon">
        {isEdit ? (
          <div className="flex items-center w-full">
            <TextArea
              rows={4}
              value={componentObj?.linkName || ""}
              placeholder="Link Name"
              className={`text-color3C3C3C text-lg font-medium py-2 bg-transparent sm:w-1/2 mr-2`}
              onChange={(e) => handleChange("linkName", e)}
            />
          </div>
        ) : (
          <Link
            target="_blank"
            href={`${item?.componentObj?.linkUrl?.startsWith("http") ? item?.componentObj?.linkUrl : `https://${item?.componentObj?.linkUrl}`}`}
            passHref
            className="w-full"
          >
            <div className="flex items-center w-full sm:w-1/2">
              <span className={`text-color3C3C3C text-lg interFonts font-medium`}>{item?.componentObj?.linkName}</span>
              <span className="ml-1.5">
                <ChevronIcon color={themeColors?.colorD91A32} />
              </span>
            </div>
          </Link>
        )}
        {isEdit && (
          <div className="flex items-center gap-2 right-2 top-2 z-10">
            <PencilIcon color={themeColors?.colorD91A32} />
            <SettingsIcon
              color={index !== null && index !== undefined && update[index]?.componentObj?.linkUrl ? themeColors?.color3C3C3C : themeColors?.colorD91A32}
              className="cursor-pointer"
              onClick={() => {
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: <LinkTagModel closeModel={closeModel} />,
                    clickedEleIndex: index !== null ? index : null,
                    tempElement: {},
                  },
                });
              }}
            />
            <DeleteElement item={item} index={index} className="!pl-0" />
          </div>
        )}
      </div>
    </>
  );
};

export default LinkTag;
