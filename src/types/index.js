// src/types/index.js

export const userModel = {
  id: 0,
  email: "",
  role: "admin", // admin | technician
  name: "",
};

export const authResponseModel = {
  token: "",
  user: userModel,
};

export const technicianModel = {
  id: 0,
  name: "",
  email: "",
  phone: "",
  speciality: "",
  createdAt: "",
};

export const interventionModel = {
  id: 0,
  title: "",
  description: "",
  status: "pending", // pending | in_progress | completed | cancelled
  priority: "medium", // low | medium | high
  technicianId: null,
  technician: null,
  createdAt: "",
  updatedAt: "",
  scheduledAt: "",
};

export const apiErrorModel = {
  message: "",
  statusCode: 500,
};

export const clientRequestModel = {
  id: 0,
  title: "",
  description: "",
  category: "",
  status: "pending", // pending | in_progress | completed | cancelled
  priority: "medium", // low | medium | high
  technician: null,
  rating: null,
  ratingComment: "",
  createdAt: "",
  updatedAt: "",
  scheduledAt: "",
};

export const messageModel = {
  id: 0,
  requestId: 0,
  senderId: 0,
  senderRole: "client", // client | technician | admin
  senderName: "",
  content: "",
  createdAt: "",
};

export const ratingPayloadModel = {
  rating: 0,
  comment: "",
};