import { type User, type InsertUser } from "@shared/schema";
import bcrypt from "bcryptjs";
import { db } from "./db";
import { users, persons } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface Person {
  id: string;
  firstName: string;
  lastName: string;
  age?: number;
  residence?: string;
  occupation?: string;
  bio?: string;
  whatsapp?: string;
  fatherId?: string;
  motherId?: string;
  spouseId?: string;
  role: "admin" | "user" | "none";
  username?: string;
  passwordHash?: string;
  sideRelations: { id: string; relationType: string }[];
  createdAt?: string;
  updatedAt?: string;
}

const SALT_ROUNDS = 10;

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPassword(username: string, newPasswordHash: string): Promise<boolean>;
  
  getPerson(id: string): Promise<Person | undefined>;
  getPersons(): Promise<Person[]>;
  createPerson(person: Omit<Person, "id">, password?: string): Promise<Person>;
  updatePerson(id: string, updates: Partial<Person & { newPassword?: string, newUsername?: string }>): Promise<Person | undefined>;
  deletePerson(id: string): Promise<boolean>;
  
  hashPassword(password: string): Promise<string>;
  comparePassword(password: string, hash: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  public async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, SALT_ROUNDS);
  }

  public async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const passwordHash = await this.hashPassword(insertUser.password);
    const result = await db.insert(users).values({
      username: insertUser.username,
      password: passwordHash,
    }).returning();
    return result[0];
  }
  
  async updateUserPassword(username: string, newPasswordHash: string): Promise<boolean> {
    const result = await db.update(users)
      .set({ password: newPasswordHash })
      .where(eq(users.username, username))
      .returning();
    
    const person = await db.select().from(persons).where(eq(persons.username, username)).limit(1);
    if (person[0]) {
      await db.update(persons)
        .set({ passwordHash: newPasswordHash })
        .where(eq(persons.username, username));
    }
    
    return result.length > 0;
  }

  async getPerson(id: string): Promise<Person | undefined> {
    const result = await db.select().from(persons).where(eq(persons.id, id)).limit(1);
    if (!result[0]) return undefined;
    
    return {
      ...result[0],
      age: result[0].age ?? undefined,
      residence: result[0].residence ?? undefined,
      occupation: result[0].occupation ?? undefined,
      bio: result[0].bio ?? undefined,
      whatsapp: result[0].whatsapp ?? undefined,
      fatherId: result[0].fatherId ?? undefined,
      motherId: result[0].motherId ?? undefined,
      spouseId: result[0].spouseId ?? undefined,
      username: result[0].username ?? undefined,
      passwordHash: result[0].passwordHash ?? undefined,
      sideRelations: (result[0].sideRelations as { id: string; relationType: string }[]) ?? [],
    };
  }

  async getPersons(): Promise<Person[]> {
    const result = await db.select().from(persons);
    return result.map(p => ({
      ...p,
      age: p.age ?? undefined,
      residence: p.residence ?? undefined,
      occupation: p.occupation ?? undefined,
      bio: p.bio ?? undefined,
      whatsapp: p.whatsapp ?? undefined,
      fatherId: p.fatherId ?? undefined,
      motherId: p.motherId ?? undefined,
      spouseId: p.spouseId ?? undefined,
      username: p.username ?? undefined,
      passwordHash: p.passwordHash ?? undefined,
      sideRelations: (p.sideRelations as { id: string; relationType: string }[]) ?? [],
    }));
  }

  async createPerson(person: Omit<Person, "id">, password?: string): Promise<Person> {
    let passwordHash: string | undefined;
    
    if (person.role !== 'none' && person.username && password) {
      passwordHash = await this.hashPassword(password);
      
      await db.insert(users).values({
        username: person.username,
        password: passwordHash,
      });
    }
    
    const result = await db.insert(persons).values({
      firstName: person.firstName,
      lastName: person.lastName,
      age: person.age,
      residence: person.residence,
      occupation: person.occupation,
      bio: person.bio,
      whatsapp: person.whatsapp,
      role: person.role,
      fatherId: person.fatherId,
      motherId: person.motherId,
      spouseId: person.spouseId,
      username: person.username,
      passwordHash,
      sideRelations: person.sideRelations || [],
    }).returning();
    
    return {
      ...result[0],
      age: result[0].age ?? undefined,
      residence: result[0].residence ?? undefined,
      occupation: result[0].occupation ?? undefined,
      bio: result[0].bio ?? undefined,
      whatsapp: result[0].whatsapp ?? undefined,
      fatherId: result[0].fatherId ?? undefined,
      motherId: result[0].motherId ?? undefined,
      spouseId: result[0].spouseId ?? undefined,
      username: result[0].username ?? undefined,
      passwordHash: result[0].passwordHash ?? undefined,
      sideRelations: (result[0].sideRelations as { id: string; relationType: string }[]) ?? [],
    };
  }

  async updatePerson(id: string, updates: Partial<Person & { newPassword?: string, newUsername?: string }>): Promise<Person | undefined> {
    const currentPerson = await this.getPerson(id);
    if (!currentPerson) return undefined;

    const updatedData: any = {
      firstName: updates.firstName ?? currentPerson.firstName,
      lastName: updates.lastName ?? currentPerson.lastName,
      age: updates.age ?? currentPerson.age,
      residence: updates.residence ?? currentPerson.residence,
      occupation: updates.occupation ?? currentPerson.occupation,
      bio: updates.bio ?? currentPerson.bio,
      whatsapp: updates.whatsapp ?? currentPerson.whatsapp,
      role: updates.role ?? currentPerson.role,
      fatherId: updates.fatherId ?? currentPerson.fatherId,
      motherId: updates.motherId ?? currentPerson.motherId,
      spouseId: updates.spouseId ?? currentPerson.spouseId,
      username: updates.newUsername ?? currentPerson.username,
      sideRelations: updates.sideRelations ?? currentPerson.sideRelations,
    };

    if (updates.newPassword && updates.newPassword.length > 0) {
      const newPasswordHash = await this.hashPassword(updates.newPassword);
      updatedData.passwordHash = newPasswordHash;
      
      const user = await this.getUserByUsername(updatedData.username);
      if (user) {
        await db.update(users)
          .set({ password: newPasswordHash })
          .where(eq(users.username, updatedData.username));
      }
    }

    const isNewAccount = updatedData.role !== 'none' && updatedData.username && !currentPerson.username;
    const isAccountRemoval = updatedData.role === 'none' && currentPerson.role !== 'none';
    
    if (isNewAccount) {
      if (!updatedData.passwordHash) {
        const defaultPassword = "password123";
        updatedData.passwordHash = await this.hashPassword(defaultPassword);
      }
      
      await db.insert(users).values({
        username: updatedData.username,
        password: updatedData.passwordHash,
      });
    } else if (isAccountRemoval) {
      if (currentPerson.username) {
        await db.delete(users).where(eq(users.username, currentPerson.username));
      }
      updatedData.username = undefined;
      updatedData.passwordHash = undefined;
    } else if (currentPerson.username && updatedData.username !== currentPerson.username) {
      const user = await this.getUserByUsername(currentPerson.username);
      if (user) {
        await db.update(users)
          .set({ username: updatedData.username })
          .where(eq(users.username, currentPerson.username));
      }
    }

    const result = await db.update(persons)
      .set(updatedData)
      .where(eq(persons.id, id))
      .returning();
    
    if (!result[0]) return undefined;
    
    return {
      ...result[0],
      age: result[0].age ?? undefined,
      residence: result[0].residence ?? undefined,
      occupation: result[0].occupation ?? undefined,
      bio: result[0].bio ?? undefined,
      whatsapp: result[0].whatsapp ?? undefined,
      fatherId: result[0].fatherId ?? undefined,
      motherId: result[0].motherId ?? undefined,
      spouseId: result[0].spouseId ?? undefined,
      username: result[0].username ?? undefined,
      passwordHash: result[0].passwordHash ?? undefined,
      sideRelations: (result[0].sideRelations as { id: string; relationType: string }[]) ?? [],
    };
  }

  async deletePerson(id: string): Promise<boolean> {
    const personToDelete = await this.getPerson(id);
    
    if (personToDelete && personToDelete.username) {
      await db.delete(users).where(eq(users.username, personToDelete.username));
    }
    
    await db.update(persons)
      .set({ 
        fatherId: null,
      })
      .where(eq(persons.fatherId, id));
    
    await db.update(persons)
      .set({ 
        motherId: null,
      })
      .where(eq(persons.motherId, id));
    
    await db.update(persons)
      .set({ 
        spouseId: null,
      })
      .where(eq(persons.spouseId, id));

    const result = await db.delete(persons).where(eq(persons.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new DbStorage();
