const initialStateCustomer = {
  fullName: "",
  nationalID: "",
  createdAt: "",
};

export default function customerReducer(state = initialStateCustomer, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.load.fullName,
        nationalID: action.load.nationalID,
        createdAt: action.load.createdAt,
      };
    case "customer/updateName":
      return { ...state, fullName: action.load };
    default:
      return state;
  }
}

export function createCustomer(fullName, nationalID) {
  return {
    type: "customer/createCustomer",
    load: {
      fullName: fullName,
      nationalID: nationalID,
      createdAt: new Intl.DateTimeFormat("en", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date()),
    },
  };
}

export function updateName(fullName) {
  return { type: "customer/updateName", load: fullName };
}
