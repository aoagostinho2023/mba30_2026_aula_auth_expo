import { getSigned } from "./auth.service";

export interface Role {
  id?: string;
  name: string;
  description?: string;
}

const URL = "http://192.168.68.110:3030/roles";

async function getHeaders() {
  const signed = await getSigned();
  const token = signed?.token;

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getList() {
  const response = await fetch(URL, {
    method: "GET",
    headers: await getHeaders(),
  });

  if (response.ok) {
    return (await response.json()) as Role[];
  }

  throw new Error("Token expired!");
}

export async function create(role: Role) {
  const response = await fetch(URL, {
    method: "POST",
    headers: await getHeaders(),
    body: JSON.stringify(role),
  });

  if (response.ok) {
    return true;
  } else if (response.status === 400) {
    return false;
  } else {
    throw new Error("Token expired!");
  }
}

export async function update(role: Role) {
  const response = await fetch(`${URL}/${role.id}`, {
    method: "PUT",
    headers: await getHeaders(),
    body: JSON.stringify(role),
  });

  if (response.ok) {
    return true;
  } else {
    throw new Error("Token expired!");
  }
}

export async function remove(id: string) {
  const response = await fetch(`${URL}/${id}`, {
    method: "DELETE",
    headers: await getHeaders(),
  });

  if (response.ok) {
    return true;
  } else {
    throw new Error("Token expired!");
  }
}
