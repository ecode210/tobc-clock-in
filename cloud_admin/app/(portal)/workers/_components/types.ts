export type WorkerItem = {
  id: string;
  name: string;
  department: string;
  phoneNumber: string;
  memberStatus: "worker" | "member";
  username: string;
  setupCode: string;
  locked: boolean;
  macAddress: string | null;
  registeredAt: string | null;
  createdAt: string;
  updatedAt: string;
};
