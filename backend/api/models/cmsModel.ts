import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config";

interface ICms extends Document {
  indexPage: boolean;
  structuredData: string | null;
  metaTitle: string;
  metaDesc: string;
  metaKeywords: string[] | null;
  urlTxt: string;
  page: string;
  picture: string;
  pageType: number;
  isDeleted: 0 | 1 | 2; // 0 = Not Deleted, 1 = Soft Deleted, 2 = Permanently Deleted
  expireAt: Date | null; // timestamp indicating when the data should be deleted
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}

const cmsSchema = new Schema<ICms>({
  indexPage: {
    type: Boolean,
    required: true,
  },
  structuredData: {
    type: Object,
  },
  metaTitle: {
    type: String,
    trim: true,
  },
  metaDesc: {
    type: String,
    trim: true,
  },
  metaKeywords: {
    type: [String],
    default: null,
  },
  urlTxt: {
    type: String,
    trim: true,
  },
  page: {
    type: String,
    trim: true,
  },
  picture: {
    type: String,
  },
  pageType: {
    type: Number,
    required: true,
    default: 1, // 1 = Normal, 2 = Help, 3 = Blog
  },
  isDeleted: {
    type: Number,
    enum: [0, 1, 2], // 0 = Not Deleted, 1 = Soft Deleted, 2 = Permanently Deleted
    default: 0,
  },
  expireAt: {
    type: Date, // timestamp for when the document should be deleted
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
  },
  deletedAt: {
    type: Date,
  },
});

const Cms = mongoose.models.Cms || mongoose.model<ICms>("Cms", cmsSchema);

export default Cms;
