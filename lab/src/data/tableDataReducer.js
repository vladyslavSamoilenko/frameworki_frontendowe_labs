export default function tableDataReducer(state, action) {
  switch (action.type) {
    case "RESET":                      // повернення до природного порядку
      return action.payload ?? state;

    case "SORT_USER_ASC":
      return [...state].sort((a, b) =>
        (a.user?.name ?? "").localeCompare(b.user?.name ?? "")
      );
    case "SORT_USER_DESC":
      return [...state].sort((a, b) =>
        (b.user?.name ?? "").localeCompare(a.user?.name ?? "")
      );

    case "SORT_COMMENTS_ASC":
      return [...state].sort((a, b) => a.comments.length - b.comments.length);
    case "SORT_COMMENTS_DESC":
      return [...state].sort((a, b) => b.comments.length - a.comments.length);

    default:
      return state;
  }
}
