import  prisma  from '../prisma';
import type { User } from '../generated/client';


export const getAllUsers = async () => {
  return await prisma.user.findMany({
    include: {
      transactions: true // Sertakan data kategori
    },
    where: { deletedAt: null } 
  });
};

export const getUserById = async (id: string): Promise<User> => {
  const user = await prisma.user.findUnique({
    where: { 
      id, 
      deletedAt: null
    },
  });

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

export const createUser = async (data: { 
  name: string; 
  email: string; 
}) => {
  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
    },
    include: {
      transactions: true
    }
  });
};
  

export const updateUser = async (id: string, data: Partial<User>): Promise<User> => {
  await getUserById((id)); // Cek existance

  return await prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteUser = async (id: string): Promise<User> => {
  await getUserById(id); // Cek existance

  return await prisma.user.update({
    where: { id },
    data: { deletedAt: new Date() }
  });
};

export const searchUsers = async (name?: string, email?: string): Promise<User[]> => {
  let result = await getAllUsers();
  if (name) {
    result = result.filter(p => p.name.toLowerCase().includes(name.toLowerCase()));
  }
  if (email) {
    result = result.filter(p => p.email.toLowerCase().includes(email.toLowerCase()));
  }
  return result;
};