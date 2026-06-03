import api from "./api";

export const loginUser = async (data) => {
  const res = await api.post("/admin/login", data);
  localStorage.setItem("token", res?.data?.token);
  localStorage.setItem("name", res?.data?.name);
  localStorage.setItem("email", res?.data?.email);
  return res.data;
};

export const getAllAdmins = async () => {
  const res = await api.get("/admin/getall");
  return res.data;
};

export const getAdminById = async (id) => {
  const res = await api.get(`/admin/getid/${id}`);
  return res.data;
};

export const createUser = async (data) => {
  const res = await api.post("/operator/createoperator", data);
  return res.data;
};

export const createTask = async (userId, data) => {
  const res = await api.post(`/tasks/create/${userId}`, data, {
    params: { user_id: userId },
  });
  return res.data;
};

export const getAllUsers = async (data) => {
  const res = await api.get("/operator/getAllOperator", data);
  return res.data;
};

export const getAllOperators = async () => {
  const res = await api.get("/operator/getAllOperator", {
    params: { page: 1, limit: 10 },
  });
  return res.data;
};

export const createTaskForOperator = async (operatorId, data) => {
  const res = await api.post(`/tasks/create/${operatorId}`, data, {
    params: { operator_id: operatorId },
  });
  return res.data;
};

export const totalDetails = async (data) => {
  const res = await api.get("/dashboard/totalDetails", data);
  return res.data;
};

export const getAllTasks = async ({ page = 1, limit = 10 } = {}) => {
  const res = await api.get("/tasks/getAllTasks", { params: { page, limit } });
  return res.data;
};

export const getTaskById = async (taskId) => {
  const res = await api.get(`/tasks/get/${taskId}`);
  return res.data;
};

export const editTask = async (taskId, data) => {
  const res = await api.put(`/tasks/edit/${taskId}`, data);
  return res.data;
};

export const deleteTask = async (taskId) => {
  const res = await api.delete(`/tasks/delete/${taskId}`);
  return res.data;
};

export const getCourses = async () => {
  const res = await api.get('/tasks/getCourses');
  return res.data;
};

export const getSubjects = async (classId) => {
  const res = await api.get('/tasks/getSubjects', { params: { classId } });
  return res.data;
};

export const getSchemaPages = async (subjectId) => {
  const res = await api.get('/tasks/getSchemaPages', { params: { subjectId } });
  return res.data;
};

export const getBookletData = async ({ page = 1, limit = 10 } = {}) => {
  const res = await api.get("/booklet/getBookletData", {
    params: { page, limit },
  });
  return res.data;
};
