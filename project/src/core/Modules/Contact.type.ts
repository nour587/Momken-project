export type ContactTypesEnum = 1 | 2 | 3;

export interface Contact {
  id?: number;
  name: string;
  firstName?: string;
  secondName?: string;
  thirdName?: string;
  dateCreatedModel?: string;
  dateUpdated?: string;
  comment: string;
  rate: number;
  telephone?: string;
  mobile?: string;
  email: string;
  brandId?: number | null;
  branchId?: number | null;
  employeeId?: number | null;
  type: ContactTypesEnum;
  employeeName?: string;
  brandName?: string;
  branchName?: string;
  subject?: string;
  statusId?: number | null;
  feedBackCategoryId?: number | null;
  feedBackCategoryName?: string;
  hide?: boolean;
  processId?: number | null;
  processName?: string;
  lastUpdatedById?: string;
  lastUpdatedByName?: string;
}

 export interface VolunteerFormValues {
  name: string;
  email: string;
  phone: string;
  position:string
  location:string
  disability:string
  message:string
}