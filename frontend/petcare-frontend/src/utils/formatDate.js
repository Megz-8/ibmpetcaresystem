// Format date to: 23 Mar 2026
export const formatDate = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Format date to: 23 March 2026
export const formatFullDate = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

// Format date to: YYYY-MM-DD (for input fields)
export const formatInputDate = (dateString) => {
  if (!dateString) return "";

  const date = new Date(dateString);
  return date.toISOString().split("T")[0];
};