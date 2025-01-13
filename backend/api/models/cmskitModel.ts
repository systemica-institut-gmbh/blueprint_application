// models/cmskitModel.ts
import { Model, Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config";

export interface ICmsKit extends Document {
  cmsId: object;
  componentName: string;
  componentArr: string;
  componentObj: string;
  position: number;
  isDeleted: number;
  deletedAt: Date;
}

const cmsKitSchema = new Schema<ICmsKit>({
  cmsId: {
    type: Schema.Types.ObjectId,
    ref: "Cms",
  },
  componentName: {
    type: String,
    required: true,
  },
  componentArr: {
    type: String,
    default: null,
  },
  componentObj: {
    type: String,
    default: null,
  },
  position: {
    type: Number,
    required: true,
  },
  isDeleted: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const CmsKit: Model<ICmsKit> = mongoose.models.CmsKit || mongoose.model<ICmsKit>("CmsKit", cmsKitSchema);

export default CmsKit;
