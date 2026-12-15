export const ROLES = {
  CUSTOMER: "customer",
  PARTNER: "partner",
  ADMIN: "admin",
} as const;

export type UserRole =
  | typeof ROLES.CUSTOMER
  | typeof ROLES.PARTNER
  | typeof ROLES.ADMIN;

export function isPartner(role?: string | null) {
  return role === ROLES.PARTNER;
}

export function isCustomer(role?: string | null) {
  return role === ROLES.CUSTOMER;
}

export function isAdmin(role?: string | null) {
  return role === ROLES.ADMIN;
}