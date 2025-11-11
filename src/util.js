export const formatDate = (input) => {
  // Slice the string into year, month, and day parts
  const year = input.slice(0, 4);
  const month = input.slice(4, 6);
  const day = input.slice(6, 8);

  // Create a Date object (note: months are 0-indexed)
  const date = new Date(`${year}-${month}-${day}`);

  // Format it
  const formatted = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return formatted;
};
