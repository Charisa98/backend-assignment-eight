import { v4 as uuidv4 } from "uuid";
import * as userRepository from "../repository/userRepository.js";

async function createUser(userData) {
  const newUser = {
    uuid: uuidv4(),
    name: userData.name,
    age: userData.age,
    gender: userData.gender,
    address: userData.address || null,
  };

  const createdUser = await userRepository.createUser(newUser);
  return createdUser;
}

async function getUsers() {
  return await userRepository.getAllUsers();
}

async function getUserById(uuid) {
  return await userRepository.getByUuid(uuid);
}

async function updateUser(uuid, updates) {
  return await userRepository.updateUser(uuid, updates);
}

async function deleteUser(uuid) {
  return await userRepository.deleteUser(uuid);
}

export { createUser, getUsers, getUserById, updateUser, deleteUser };
