export const getDatesForMonth = () => {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;
  const daysInMonth = new Date(year, month, 0).getDate();

  const datesArray = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const formattedDate = `${month.toString().padStart(2, '0')}/${day
      .toString()
      .padStart(2, '0')}/${year}`;
    datesArray.push(formattedDate);
  }

  return datesArray;
};
// export function convertDateFormat(dateString: string): string {
//   const [month, day, year] = dateString.split('/');
//   return `${day}/${month}/${year}`;
// }
export function convertDateFormat(dateString: string | undefined): string {
  // Check if dateString is undefined or null before splitting
  if (dateString === undefined || dateString === null) {
    // Handle the case where dateString is undefined or null, return an appropriate value or throw an error.
    throw new Error('Invalid date string: cannot convert undefined or null.');
  }

  const [month, day, year] = dateString.split('/');
  return `${day}/${month}/${year}`;
}
export function generateRandomUUID() {
  const uuidTemplate = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx';
  return uuidTemplate.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
export const is_live = false;
