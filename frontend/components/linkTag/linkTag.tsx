import { useContext } from "react";
import { ComponentObject, LinkTagProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import { themeColors } from "constants/colorCodes";
import DeleteElement from "views/cms/deleteElement";
import { SettingsIcon, PencilIcon } from "@blueprint/frontend/components/icons/icons";
import LinkTagModel from "./linkTagModel";
import LinkTagComp from "@blueprint/frontend/components/linkTag/linkTag";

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

  const createHandleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => handleChange(e.target.name, e);

  return (
    <>
      <div className="flex items-center justify-between editicon">
        <LinkTagComp
          data={{ linkName: componentObj?.linkName, linkUrl: item?.componentObj?.linkUrl, linkNameHref: item?.componentObj?.linkName }}
          isEdit={isEdit}
          handleChange={createHandleChange}
        />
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
