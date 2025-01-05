// models/cmskitModel.ts
import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config";

interface ICmsKit extends Document {
  cmsId: object;
  componentName: string;
  componentArr: string;
  componentObj: string;
  position: number;
  isDeleted: 0 | 1 | 2; // 0 = Not Deleted, 1 = Soft Deleted, 2 = Permanently Deleted
  expireAt: number | null; // Timestamp indicating when the data should be deleted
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
    enum: [0, 1, 2], // 0 = Not Deleted, 1 = Soft Deleted, 2 = Permanently Deleted
    default: 0,
  },
  expireAt: {
    type: Number, // timestamp for when the document should be deleted
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const CmsKit = mongoose.models.CmsKit || mongoose.model<ICmsKit>("CmsKit", cmsKitSchema);

export default CmsKit;
