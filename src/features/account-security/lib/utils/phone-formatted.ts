export const phoneFormatted = (phone: string): string => {
  const arr = phone.split("").map((item, i, array) => {
    if (i > 1 && i < array.length - 4) return "*";
    return item;
  });

  const p1 = [...arr].splice(0, 2);
  const p2 = [...arr].splice(2, 3);
  const p3 = [...arr].splice(5, 3);
  const p4 = [...arr].splice(8, 2);
  const p5 = [...arr].splice(10, 2);

  const res = [...p1, " ", ...p2, "-", ...p3, "-", ...p4, "-", ...p5];

  return res.join("");
};
