import { PencilIcon } from "@blueprint/frontend/components/icons/icons";
import { ListProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import Textarea from "components/textArea/textArea";
import { themeColors } from "constants/colorCodes";
import { CMSContext } from "context/cms.context";
import { useContext } from "react";
import DeleteElement from "views/cms/deleteElement";

const List: React.FC<ListProps> = ({ item, index, isEdit = true, addElement }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const componentArr = item?.componentArr || [];
  const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];
  const updateComponentArr = (update[index] as PageJsonItem)?.componentArr || [];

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
                    <Textarea
                      rows={2}
                      value={row?.listItem || ""}
                      placeholder="List Item"
                      className={`text-lg font-normal text-color707070 leading-[30px] sm:w-1/2`}
                      onChange={(e) => handleChange("listItem", e?.target?.value, itemIndex)}
                    />
                  ) : (
                    <div>
                      <p className={`interFonts text-lg font-normal text-color707070 leading-[30px]  outline-none w-full sm:w-1/2`}>{row?.listItem}</p>
                    </div>
                  )}
                  {isEdit && (
                    <div className="flex items-center">
                      <PencilIcon color={themeColors.colorD91A32} />
                      <DeleteElement item={item} index={index} itemIndex={itemIndex} padding={0} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {isEdit && (
            <div
              onClick={() => {
                addElement && addElement(index, 4);
              }}
            >
              <button type="button" className={`pt-4 font-normal text-base interFonts text-color707070 items-center justify-center hover:bg-white`}>
                Bitte klicken, um ein neues Element hinzuzufügen.
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default List;
