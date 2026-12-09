import argon2 from "argon2";

const users = [
  { email: "admin@example.com", password: "Admin123!" },
  { email: "jakarta@example.com", password: "Jakarta123!" },
  { email: "surabaya@example.com", password: "Surabaya123!" },
  { email: "manager@example.com", password: "Manager123!" },
];

async function main() {
  for (const user of users) {
    const hash = await argon2.hash(user.password, {
      type: argon2.argon2id,
    });

    console.log(`${user.email}: ${hash}`);
  }
}

main();
