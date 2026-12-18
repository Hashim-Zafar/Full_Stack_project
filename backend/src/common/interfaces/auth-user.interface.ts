/** The signed-in customer, attached to the request by SupabaseAuthGuard. */
export interface AuthUser {
  id: string;
  email: string;
  name: string;
}
