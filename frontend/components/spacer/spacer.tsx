import { useContext } from "react";
import { SpacerProps } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "constants/colorCodes";
import DeleteElement from "views/cms/deleteElement";
import SpacerModel from "./spacerModel";

const Spacer: React.FC<SpacerProps> = ({ item, index, isEdit = true, closeModel }) => {
  const { dispatch: CMSDispatch } = useContext(CMSContext) || {
    dispatch: () => {},
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div
          style={{
            height: `${item?.componentObj?.height || "20"}px`,
          }}
        ></div>
        {isEdit && (
          <div className="flex items-center gap-2 right-2 top-2 z-10">
            <SettingsIcon
              color={themeColors?.color3C3C3C}
              onClick={() => {
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: <SpacerModel closeModel={closeModel} />,
                    clickedEleIndex: index !== null ? index : null,
                    tempElement: {},
                  },
                });
              }}
              className="cursor-pointer"
            />
            <DeleteElement item={item} index={index} />
          </div>
        )}
      </div>
    </>
  );
};
export default Spacer;
