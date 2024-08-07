import { Schema } from "mongoose";
import { mongoose } from "@blueprint/shared/config";

interface ICms extends Document {
  indexPage: boolean;
  structuredData: string | null;
  metaTitle: string;
  metaDesc: string;
  metaKeywords: string[] | null;
  urlTxt: string;
  h1: string;
  h3: string;
  picture: string;
  pageType: number;
  isHome: boolean;
  isDeleted: number;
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
  h1: {
    type: String,
    trim: true,
  },
  h3: {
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
  isHome: {
    type: Boolean,
    default: false,
  },
  isDeleted: {
    type: Number,
    default: 0,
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
