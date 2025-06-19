import { IProductTypeEnum } from "@blueprint/shared/interfaces/product/productInterface";

export const allocationDropdownData = [
  { label: "Assigned", value: "assigned" },
  { label: "Unassigned", value: "unassigned" },
];

export const statusDropDownData = [
  { value: "open", label: "Offen" },
  {
    value: "in_progress",
    label: "In Bearbeitung",
  },
  { value: "follow_up", label: "Wiedervorlage" },
  { value: "archived", label: "Archiviert" },
  {
    value: "closed",
    label: "Geschlossen",
  },
  {
    value: "discussion",
    label: "Zur Besprechung",
  },
];

export const productStatusDropdownData = [
  { value: true, label: "Public" },
  { value: false, label: "Private" },
];

export const freeTrialAvailableDropdownData = [
  { value: true, label: "Available" },
  { value: false, label: "Unavailable" },
];

export const subscriptionStatusDropdownData = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
  { value: "Hold", label: "Hold" },
];

export const invoiceStatusDropdownData = [
  { value: "Pending", label: "Pending" },
  { value: "Paid", label: "Paid" },
  { value: "Partially Paid", label: "Partially Paid" },
  { value: "Cancelled", label: "Cancelled" },
];

export const productTypeDropdownData = [
  { value: IProductTypeEnum.SUBSCRIPTION, label: "Subscription" },
  { value: IProductTypeEnum.ADHOC, label: "Ad Hoc" },
  { value: IProductTypeEnum.POSTPAID, label: "Postpaid" },
];
