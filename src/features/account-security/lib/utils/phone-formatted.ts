export const phoneFormatted = (phone: string): string => {
  if (!phone || !phone.length) return "";

  const covertArr = phone.split("").map((item, i, array) => {
    if (i > 1 && i < array.length - 4) return "*";
    return item;
  });

  const parts = {
    1: [...covertArr].splice(0, 2),
    2: [...covertArr].splice(2, 3),
    3: [...covertArr].splice(5, 3),
    4: [...covertArr].splice(8, 2),
    5: [...covertArr].splice(10, 2),
  };

  const res = [
    ...parts["1"],
    " ",
    ...parts["2"],
    "-",
    ...parts["3"],
    "-",
    ...parts["4"],
    "-",
    ...parts["5"],
  ];

  return res.join("");
};
