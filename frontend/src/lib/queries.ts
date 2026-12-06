// All awardPage docs (for /awards page grouping)
export const ALL_AWARDPAGES_QUERY = `
  *[_type == "awardPage"] {
    key,
    name,
    color,
    frame,
    items,
  }
`;