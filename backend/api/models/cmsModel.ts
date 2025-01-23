import { Model, Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config";
import { ICmsKit } from "./cmskitModel";

export interface ICms extends Document {
  indexPage: boolean;
  structuredData: string | null;
  metaTitle: string;
  metaDesc: string;
  metaKeywords: string[] | null;
  urlTxt: string;
  page: string;
  picture: string;
  pageType: number;
  isDeleted: number;
  deletedAt: Date;
  kit?: ICmsKit[];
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
    default: 0,
  },
  deletedAt: {
    type: Date,
  },
}, { timestamps: true });

const Cms: Model<ICms> = mongoose.models.Cms || mongoose.model<ICms>("Cms", cmsSchema);

export default Cms;
