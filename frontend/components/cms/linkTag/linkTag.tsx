import { useContext } from "react";
import Link from "next/link";
import { ComponentObject, LinkTagProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import { themeColors } from "constants/colorCodes";
import DeleteElement from "views/cms/deleteElement";
import Textarea from "components/textArea/textArea";
import { PencilIcon, SettingsIcon } from "components/cms/icons/icons";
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
            <Textarea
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
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.227806 11.7803C-0.0525706 11.51-0.074138 11.0845 0.163104 10.7903L0.227806 10.7197L5.12167 6L0.227806 1.28033C-0.0525706 1.00997-0.074138 0.584544 0.163104 0.290325L0.227806 0.21967C0.508182-0.0506931 0.949362-0.0714902 1.25448 0.157278L1.32775 0.21967L6.77219 5.46967C7.05257 5.74003 7.07414 6.16546 6.8369 6.45967L6.77219 6.53033L1.32775 11.7803C1.02401 12.0732 0.531547 12.0732 0.227806 11.7803Z"
                    fill={themeColors?.colorD91A32}
                  />
                </svg>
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
            <DeleteElement item={item} index={index} padding={0} />
          </div>
        )}
      </div>
    </>
  );
};

export default LinkTag;
