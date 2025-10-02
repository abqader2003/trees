import { db } from "./db";
import { users, persons } from "@shared/schema";
import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

async function seed() {
  console.log("Seeding database...");

  const existingPersons = await db.select().from(persons);
  if (existingPersons.length > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  const seedPersons = [
    {
      id: "1",
      firstName: "أحمد",
      lastName: "السالم",
      age: 85,
      residence: "الرياض، المملكة العربية السعودية",
      occupation: "متقاعد",
      bio: "جد العائلة، أسس الأعمال التجارية للعائلة في الستينيات",
      whatsapp: "+966501111111",
      role: "admin" as const,
      username: "admin",
      passwordHash: await hashPassword("asd123"),
      spouseId: "2",
      fatherId: null,
      motherId: null,
      sideRelations: [],
    },
    {
      id: "2",
      firstName: "فاطمة",
      lastName: "العلي",
      age: 80,
      residence: "الرياض، المملكة العربية السعودية",
      occupation: "ربة منزل",
      bio: "جدة العائلة، معلمة متقاعدة",
      whatsapp: "+966501111112",
      role: "none" as const,
      spouseId: "1",
      fatherId: null,
      motherId: null,
      sideRelations: [],
    },
    {
      id: "3",
      firstName: "محمد",
      lastName: "السالم",
      age: 55,
      residence: "جدة، المملكة العربية السعودية",
      occupation: "مهندس معماري",
      bio: "مهندس معماري متخصص في التصميم الحديث مع لمسات تراثية",
      whatsapp: "+966502222222",
      fatherId: "1",
      motherId: "2",
      role: "admin" as const,
      username: "mohamed.s",
      passwordHash: await hashPassword("123"),
      spouseId: "4",
      sideRelations: [],
    },
    {
      id: "4",
      firstName: "سارة",
      lastName: "الأحمد",
      age: 52,
      residence: "جدة، المملكة العربية السعودية",
      occupation: "معلمة لغة عربية",
      bio: "معلمة لغة عربية في مدرسة ثانوية",
      whatsapp: "+966502222223",
      spouseId: "3",
      role: "user" as const,
      username: "sara.a",
      passwordHash: await hashPassword("123"),
      fatherId: null,
      motherId: null,
      sideRelations: [],
    },
    {
      id: "5",
      firstName: "خالد",
      lastName: "السالم",
      age: 28,
      residence: "الرياض، المملكة العربية السعودية",
      occupation: "طبيب",
      bio: "طبيب أطفال في مستشفى حكومي",
      whatsapp: "+966503333333",
      fatherId: "3",
      motherId: "4",
      role: "user" as const,
      username: "khalid.s",
      passwordHash: await hashPassword("123"),
      spouseId: null,
      sideRelations: [],
    },
    {
      id: "6",
      firstName: "نورة",
      lastName: "السالم",
      age: 25,
      residence: "جدة، المملكة العربية السعودية",
      occupation: "مصممة جرافيك",
      bio: "مصممة جرافيك تعمل في شركة إعلانات",
      whatsapp: "+966503333334",
      fatherId: "3",
      motherId: "4",
      role: "user" as const,
      username: "noura.s",
      passwordHash: await hashPassword("123"),
      spouseId: null,
      sideRelations: [],
    },
    {
      id: "7",
      firstName: "عبدالله",
      lastName: "السالم",
      age: 50,
      residence: "الدمام، المملكة العربية السعودية",
      occupation: "رجل أعمال",
      bio: "رجل أعمال في قطاع الاستيراد والتصدير",
      whatsapp: "+966504444444",
      fatherId: "1",
      motherId: "2",
      role: "user" as const,
      username: "abdullah.s",
      passwordHash: await hashPassword("123"),
      spouseId: "8",
      sideRelations: [],
    },
    {
      id: "8",
      firstName: "منى",
      lastName: "الحربي",
      age: 48,
      residence: "الدمام، المملكة العربية السعودية",
      occupation: "صيدلانية",
      bio: "صيدلانية تدير صيدلية خاصة",
      whatsapp: "+966504444445",
      spouseId: "7",
      role: "user" as const,
      username: "mona.h",
      passwordHash: await hashPassword("123"),
      fatherId: null,
      motherId: null,
      sideRelations: [],
    },
    {
      id: "9",
      firstName: "يوسف",
      lastName: "السالم",
      age: 22,
      residence: "الدمام، المملكة العربية السعودية",
      occupation: "طالب جامعي",
      bio: "طالب هندسة حاسب في السنة النهائية",
      whatsapp: "+966505555555",
      fatherId: "7",
      motherId: "8",
      role: "user" as const,
      username: "yousef.s",
      passwordHash: await hashPassword("123"),
      spouseId: null,
      sideRelations: [],
    },
    {
      id: "10",
      firstName: "عمر",
      lastName: "السالم",
      age: 48,
      residence: "الرياض، المملكة العربية السعودية",
      occupation: "محامي",
      bio: "محامي متخصص في القضايا التجارية",
      whatsapp: "+966506666666",
      fatherId: "1",
      motherId: "2",
      role: "user" as const,
      username: "omar.s",
      passwordHash: await hashPassword("123"),
      spouseId: "11",
      sideRelations: [],
    },
    {
      id: "11",
      firstName: "لينا",
      lastName: "القحطاني",
      age: 45,
      residence: "الرياض، المملكة العربية السعودية",
      occupation: "طبيبة أسنان",
      bio: "طبيبة أسنان تملك عيادة خاصة",
      whatsapp: "+966506666667",
      spouseId: "10",
      role: "user" as const,
      username: "lina.a",
      passwordHash: await hashPassword("123"),
      fatherId: null,
      motherId: null,
      sideRelations: [],
    },
    {
      id: "12",
      firstName: "ريم",
      lastName: "السالم",
      age: 20,
      residence: "الرياض، المملكة العربية السعودية",
      occupation: "طالبة جامعية",
      bio: "طالبة طب في السنة الثالثة",
      whatsapp: "+966507777777",
      fatherId: "10",
      motherId: "11",
      role: "user" as const,
      username: "reem.s",
      passwordHash: await hashPassword("123"),
      spouseId: null,
      sideRelations: [],
    },
  ];

  console.log("Inserting persons...");
  await db.insert(persons).values(seedPersons);

  const userRecords = seedPersons
    .filter((p) => p.username && p.passwordHash)
    .map((p) => ({
      id: p.id,
      username: p.username!,
      password: p.passwordHash!,
    }));

  console.log("Inserting users...");
  await db.insert(users).values(userRecords);

  console.log("Database seeded successfully!");
}

seed()
  .then(() => {
    console.log("Seed completed");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
