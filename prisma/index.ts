import { PrismaClient } from "@prisma/client";
import { create } from "domain";

const prisma = new PrismaClient();

async function main() {
 await prisma.user.create({
    data: {
      name: "abbas",
      email: "abbass@daher.ccm",
      address:{
            street:"street",
            city:"city",
            state:"state",
            zip:"zip"
      }
      

    }
  });
}

main()
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
