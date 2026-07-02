import api from "./api";

export const workforceService = {
  getEmployees: async ({ page = 1, limit = 10, search = "", department, status }) => {
    const users = await api.get("/users");

    let filtered = users.map((u, i) => ({
      id: u.id,
      name: u.name,
      role: u.company.bs.split(" ")[0],
      department: u.company.name,
      status: ["Active", "On Leave", "Exited"][i % 3],
      email: u.email,
    }));

    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.name.toLowerCase().includes(s) ||
          e.role.toLowerCase().includes(s) ||
          String(e.id).includes(s)
      );
    }
    if (department) filtered = filtered.filter((e) => e.department === department);
    if (status) filtered = filtered.filter((e) => e.status === status);

    const total = filtered.length;
    const start = (page - 1) * limit;
    const results = filtered.slice(start, start + limit);

    return { results, total };
  },

  getDepartments: async () => {
    const users = await api.get("/users");
    const unique = [...new Set(users.map((u) => u.company.name))];
    return unique.map((name, i) => ({ id: i + 1, name }));
  },

  getKPIs: async () => {
    const posts = await api.get("/posts");
    return {
      totalEmployees: 145,
      activeEmployees: 128,
      attritionRate: 6.4,
      openPositions: 12,
      avgTenureYears: 3.2,
      trainingCompletion: 82,
      sampleCount: posts.length,
    };
  },

  getSkillAnalytics: () => api.get("/posts").then((p) => p.slice(0, 8)),
  getRecruitmentAnalytics: () => api.get("/posts").then((p) => p.slice(0, 8)),
  getLearningAnalytics: () => api.get("/posts").then((p) => p.slice(0, 8)),
  getAttritionPrediction: () => api.get("/posts").then((p) => p.slice(0, 8)),
  getDemandForecast: () => api.get("/posts").then((p) => p.slice(0, 8)),
};