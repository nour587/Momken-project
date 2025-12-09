export type Topic = {
  image: string
  title?: string
  paragraph?: string
}

export type contents = {
  about: string
  vision: string
  mision: string
  interest?:string
  moreDetails?:string
  info?:string
}

 export type Item = {
  icon: string;
  title: string;
  topic?: string;
  desc?: string;
  subtitle?: string;
  detail?: string;
  desc2?: string;
  subtitle2?: string;
  subtitle3?: string;
  subtitle4?: string;
  primaryColor?: string;
  secondaryColor?: string;
  color?: string;
};

 export type AboutProps = {
  title: string;
  items: Item[];
  desc?: string;
  subtitle?: string;
  detail?: string;
  desc2?: string;
  subtitle2?: string;
  subtitle3?: string;
  subtitle4?: string;
  primaryColor?: string;
  secondaryColor?: string;
  color?: string;
  ToLink: string;
};
