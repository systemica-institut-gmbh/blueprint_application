// models/cmskitModel.ts
import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config";

interface ICmsKit extends Document {
  cmsId: object;
  componentName: string;
  componentArr: string;
  componentObj: string;
  position: number;
  isDeleted: number;
  createdAt: Date;
  updatedAt: Date;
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
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const CmsKit = mongoose.models.CmsKit || mongoose.model<ICmsKit>("CmsKit", cmsKitSchema);

export default CmsKit;
