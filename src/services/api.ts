export const appSleuthApi = {
  async login(email: string) {
    await new Promise((r) => setTimeout(r, 250));
    return { analystName: 'Eng. Aly', email };
  },
  async register(fullName: string, email: string) {
    await new Promise((r) => setTimeout(r, 250));
    return { analystName: fullName || 'Eng. Aly', email };
  },
};
