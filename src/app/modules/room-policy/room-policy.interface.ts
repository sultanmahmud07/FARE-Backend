// const resule = {
// _id: 'esdhsidsjdkshdsjkhnj1212012819218',
// policy :[
// {
// id: 1,
// item: "testing"
// },
// {
// id: 2,
// item: "testing"
// },
// ]
// }
//

type PolicyItem = {
  id: number;
  item: string;
};

export type IPolicy = {
  _id: string;
  policy: PolicyItem[];
};
