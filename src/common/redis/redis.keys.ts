export const RedisKeys = {
  clientLogout: (userId?: string) =>
    userId ? `logoutAt:user:${userId}` : `global:forceLogoutAt:client`,

  adminLogout: (adminId?: string) =>
    adminId ? `logoutAt:admin:${adminId}` : `global:forceLogoutAt:admin`,

  otp: (mobile: string) => `otp:${mobile}`,

  userProfile: (userId: string) => `userProfile:${userId}`,

  roleGuard:(adminId:string)=>`admin:role:session:${adminId}`,

  userGuardKey:(userId:string)=>`user:guard:${userId}`,
  adminGuardKey:(adminId:string)=>`admin:guard:${adminId}`,
};
