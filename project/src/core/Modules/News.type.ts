export type Item = {
  [x: string]: any
  head? :string
  img: string
  title: string
  position?: string
  role?: string
  description?:string
  cv?: string
  role2? :string
}
 export type Boardprops ={
  data: Item[]
  head? :string
  subtitle:string
  functions:string
}