import { Schema } from "mongoose";
import { mongoose } from "@shared/config";

interface ICms extends Document {
  indexPage: boolean;
  structuredData: string | null;
  metaTitle: string;
  metaDesc: string;
  metaKeywords: string[];
  urlTxt: string;
  h1: string;
  h3: string;
  picture: string;
  pageType: number;
  displayOnHeader: boolean;
  displayText: string;
  orderOnHeader: number;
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
  displayOnHeader: {
    type: Boolean,
    default: false,
  },
  displayText: {
    type: String,
  },
  orderOnHeader: {
    type: Number,
  },
  isDeleted: {
    type: Number,
    default: 0,
  },
  isHome: {
    type: Boolean,
    default: false,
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
