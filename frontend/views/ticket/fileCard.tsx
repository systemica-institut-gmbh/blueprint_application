import { DownloadIcon } from "@blueprint/frontend/components/icons/icons";
import Box from "./box";
import { themeColors } from "constants/colorCodes";

type FileCardType = {
    fileType: string;
    size: string;
    fileName: string;
    downloadIcon: boolean;
}


const FileCard = ({ fileType, size, fileName, downloadIcon, ...rest }: FileCardType) => {
    
    return (
      <Box {...rest} className="shadow-sm h-full cursor-pointer">
        <div className="grid gap-1 h-full grid-cols-6">
          <span className={`bg-colorD91A32 text-white w-fit text-center text-sm px-1 py-[2px] font-semibold h-fit`}>
            {fileType.split(".").pop()?.toUpperCase()}
          </span>
          <div className="pl-1 col-span-5">
            <div className="flex flex-col space-y-1">
              <div className="text-sm md:ml-4 2xl:ml-0 h-full text-color707070 break-words font-medium">
                {fileName.length > 60
                  ? `${fileName.slice(0, 50)}...${fileType.split(".").pop()?.toLocaleLowerCase()}`
                  : fileName}
              </div>
              <div className="flex md:ml-4 2xl:ml-0 items-center space-x-3">
                <div className="text-sm text-[#A6A6A6]">{Math.floor(Number(size) / 1024) + "KB"}</div>
                {downloadIcon && (
                  <div>
                    <DownloadIcon className="w-4 h-4" color={themeColors.PrimaryBtnColor} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Box>
    );
};

export default FileCard;