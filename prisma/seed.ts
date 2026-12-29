import { PrismaClient } from "../generated/prisma/client";
import { faker } from "@faker-js/faker";
const prisma = new PrismaClient();
async function main() {
            // generate fake todo.
  for (let i = 0; i < 25; i++) {
    await prisma.todo.create({
      data: {
            title:faker.lorem.text(),
            body:faker.lorem.paragraph(),
            completed:false,
      },
    });
  }

  // generate fake useres.
//   for (let i = 0; i < 25; i++) {
//     await prisma.user.create({
//       data: {
//         email: faker.internet.email(),
//         name: faker.internet.username(),
//         address: {
//           street: faker.location.street(),
//           city: faker.location.city(),
//           state: faker.location.state(),
//           zip: faker.location.zipCode(),
//         },
//         posts: {
//           create: {
//             title: "Check out Prisma with Next.js",
//             published: true,
//           },
//         },
//       },
//     });
//   }


//   const data = await prisma.user.createMany({
//     data: Array.from({ length: 25 }, () => ({
//       email: faker.internet.email(),
//       name: faker.internet.username(),
//       address: {
//         street: faker.location.street(),
//         city: faker.location.city(),
//         state: faker.location.state(),
//         zip: faker.location.zipCode(),
//       },

//       posts: {
//         create: {
//           title: "Check out Prisma with Next.js",
//           published: true,
//         },
//       },
//     })),
//   });

//   console.log({ data });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
